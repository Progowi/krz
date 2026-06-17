import puppeteer from "puppeteer";

console.log("[1] Launching browser...");
const browser = await puppeteer.launch({ headless: false });
console.log("[2] Browser launched.");
const page = await browser.newPage();
console.log("[3] New page created.");

browser.on("disconnected", () => {
	console.error("Przeglądarka została rozłączona (target closed)." );
});
page.on("close", () => {
	console.error("Strona została zamknięta przed zakończeniem skryptu.");
});

page.setDefaultTimeout(120000);
page.setDefaultNavigationTimeout(120000);
console.log("[4] Timeouts set.");

console.log("[5] Navigating to KRZ URL...");
await page.goto(
	"https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRdrGui.WyszukiwanieDoradcow?params=JTdCJTdE&itemId=item-5&seq=0",
	{ waitUntil: "domcontentloaded" }
);
console.log("[6] Navigation finished (domcontentloaded).");

const waitForSelectorInAnyFrame = async (selector, timeoutMs = 120000) => {
	const start = Date.now();
	while (Date.now() - start < timeoutMs) {
		for (const frame of page.frames()) {
			try {
				const handle = await frame.$(selector);
				if (handle) {
					console.log(`Znaleziono selektor w ramce: ${frame.url()}`);
					return frame;
				}
			} catch (_) {
				// ignore and keep polling
		  }
		}
		await new Promise((resolve) => setTimeout(resolve, 500));
	}
	return null;
};

const DIALOG_BASE_SELECTOR = 'div[role="dialog"]';
const DIALOG_LABEL_SELECTOR = `${DIALOG_BASE_SELECTOR} [header="Dane podstawowe"] krz-dane-podstawowe-doradcy label`;
const DIALOG_CONTACT_SELECTOR = `${DIALOG_BASE_SELECTOR} krz-dane-kontaktowe-doradcy label`;
const waitForDialogInAnyFrame = async (timeoutMs = 120000) =>
	waitForSelectorInAnyFrame(DIALOG_BASE_SELECTOR, timeoutMs);

try {
	console.log("[7] Waiting for body...");
	await page.waitForSelector("body", { timeout: 120000 });
	console.log("[8] Body ready.");
	console.log("[9] Waiting for table wrapper...");
	const tableFrame = await waitForSelectorInAnyFrame(".ui-table-wrapper.ng-star-inserted", 120000);
	if (!tableFrame) {
		const readyState = await page.evaluate(() => document.readyState);
		const rowCountNow = await page.evaluate(
			() => document.querySelectorAll(".ui-table-wrapper.ng-star-inserted tbody tr").length
		);
		console.error(
			"[9] Nie znaleziono tabeli w żadnej ramce. readyState=",
			readyState,
			"rows=",
			rowCountNow
		);
		throw new Error("Nie znaleziono wrappera tabeli.");
	}
	console.log("[10] Table wrapper found.");

	let rowsData = [];
	for (let attempt = 1; attempt <= 30; attempt++) {
		console.log(`[11.${attempt}] Checking row count...`);
		const rowCount = await tableFrame.$$eval(
			".ui-table-wrapper.ng-star-inserted tbody tr",
			(rows) => rows.length
		);
		console.log(`Próba ${attempt}/30: rows=${rowCount}`);
		if (rowCount > 0) {
			console.log("[12] Rows detected. Extracting data...");
			rowsData = await tableFrame.$$eval(
				".ui-table-wrapper.ng-star-inserted tbody tr",
				(rows) =>
					rows.map((row) => {
						const cells = Array.from(row.querySelectorAll("td")).map((td) => {
							const clone = td.cloneNode(true);
							clone.querySelectorAll("span.ui-column-title").forEach((el) => el.remove());
							const text = clone.textContent || "";
							return text.trim().replace(/\s+/g, " ");
            });
            const data = {
							imiona: cells[0] || "",
							nazwiska: cells[1] || "",
							nrLicencjiLubDecyzji: cells[2] || "",
							miejscowosc: cells[3] || "",
							zawieszony: cells[4] || "",
							kwalifikowany: cells[5] || "",
							dataUzyskaniaLicencji: "",
							dataUzyskaniaKwalifikacji: ""
            }
            console.log("Extracted row data:", data);
            return data;
					})
			);
			console.log("[13] Data extracted.");

			const buttonCount = await tableFrame.$$eval(
				"button[title=\"Pokaż\"]",
				(btns) => btns.length
			);
			console.log(`[13.1] Found buttons: ${buttonCount}`);
			for (let i = 0; i < Math.min(buttonCount, rowsData.length); i++) {
				const rowLabel = `${rowsData[i].imiona} ${rowsData[i].nazwiska}`.trim();
				console.log(`[13.2.${i + 1}] Opening dialog for: ${rowLabel}`);
				let dialogOpened = false;
				for (let attempt = 1; attempt <= 3; attempt++) {
					console.log(`[13.2.${i + 1}.${attempt}] Clicking Pokaż...`);
					const clicked = await tableFrame.evaluate((index) => {
						const buttons = Array.from(document.querySelectorAll('button[title="Pokaż"]'));
						const btn = buttons[index];
						if (!btn) return false;
						btn.scrollIntoView({ block: 'center', inline: 'center' });
						btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
						return true;
					}, i);
					if (!clicked) {
						console.log(`[13.2.${i + 1}.${attempt}] Nie znaleziono przycisku.`);
						break;
					}
					try {
						const dialogFrame = await waitForDialogInAnyFrame(10000);
						if (dialogFrame) {
							dialogOpened = true;
							break;
						}
					} catch (_) {
						console.log(`[13.2.${i + 1}.${attempt}] Dialog jeszcze nie otwarty, retry...`);
					}
				}
				if (!dialogOpened) {
					console.log(`[13.2.${i + 1}] Nie udało się otworzyć dialogu.`);
					continue;
				}
				const dialogFrame = await waitForDialogInAnyFrame(10000);
				if (!dialogFrame) {
					console.log(`[13.2.${i + 1}] Dialog nie został odnaleziony po otwarciu.`);
					continue;
				}
				console.log(`[13.2.${i + 1}] Reading dialog data...`);
				const dialogData = await dialogFrame.$$eval(
					DIALOG_BASE_SELECTOR,
					(dialogs) => {
						const dialog = dialogs[0];
						if (!dialog) return { __debug__: "no-dialog" };
						const normalize = (value) =>
							(value || "")
								.replace(/\u00a0/g, " ")
								.replace(/\s+/g, " ")
								.trim();
						const stripPrefix = (label, value) => {
							if (!label || !value) return value;
							const normalizedLabel = normalize(label);
							const normalizedValue = normalize(value);
							if (normalizedValue.startsWith(normalizedLabel)) {
								return normalize(normalizedValue.slice(normalizedLabel.length));
							}
							return normalizedValue;
						};
						const podstawoweNodes = dialog.querySelectorAll("[header=\"Dane podstawowe\"] krz-dane-podstawowe-doradcy label");
						const kontaktoweNodes = dialog.querySelectorAll("krz-dane-kontaktowe-doradcy label");
						const podstawowe = {};
						const kontaktowe = {};
						const extractValue = (label) => {
							const labelText = normalize(label.textContent);
							if (!labelText) return { labelText: "", valueText: "" };
							const container = label.parentElement;
							let valueEl = label.nextElementSibling;
							if (!valueEl && container) {
								valueEl = container.querySelector(":scope > *:not(label)");
							}
							let rawValue = "";
							if (valueEl) {
								const valueClone = valueEl.cloneNode(true);
								valueClone.querySelectorAll("label").forEach((el) => el.remove());
								rawValue = valueClone.textContent || "";
							}
							if (!rawValue && container?.nextElementSibling) {
								const fallbackClone = container.nextElementSibling.cloneNode(true);
								fallbackClone.querySelectorAll("label").forEach((el) => el.remove());
								rawValue = fallbackClone.textContent || "";
							}
							const valueText = stripPrefix(labelText, rawValue);
							return { labelText, valueText };
						};
						podstawoweNodes.forEach((label) => {
							const { labelText, valueText } = extractValue(label);
							if (!labelText) return;
							podstawowe[labelText] = valueText;
						});
						kontaktoweNodes.forEach((label) => {
							const { labelText, valueText } = extractValue(label);
							if (!labelText) return;
							kontaktowe[labelText] = valueText;
						});
						return {
							__debugLabelCount: podstawoweNodes.length,
							__debugContactLabelCount: kontaktoweNodes.length,
							podstawowe,
							kontaktowe
						};
					}
				);
				console.log(`[13.2.${i + 1}] Dialog data read, labels=${dialogData.__debugLabelCount ?? 0}`);
				console.log(`[13.2.${i + 1}] Dialog data:`, dialogData);

				const expectedLabels = new Set([
					"Imię i nazwisko",
					"Numer licencji doradcy restrukturyzacyjnego",
					"Data uzyskania licencji",
					"Kwalifikowany doradca restrukturyzacyjny",
					"Data uzyskania kwalifikacji",
					"Uprawnienia z licencji zawieszone"
				]);

				if (dialogData.__debugLabelCount === 0 || dialogData.__debug__ === "no-dialog") {
					const dialogText = await dialogFrame.$eval(
						"div[role=\"dialog\"]",
						(el) => (el.textContent || "").trim().slice(0, 500)
					);
					console.log(`[DEBUG] Brak labeli w dialogu (${rowLabel}). Tekst: ${dialogText}`);
				}

				Object.keys(dialogData.podstawowe || {}).forEach((label) => {
					if (label.startsWith("__")) return;
					if (!expectedLabels.has(label)) {
						console.log(`[INFO] Inna labelka: ${label} | osoba: ${rowLabel}`);
					}
				});

				rowsData[i].dataUzyskaniaLicencji = dialogData.podstawowe?.["Data uzyskania licencji"] || "";
				rowsData[i].dataUzyskaniaKwalifikacji = dialogData.podstawowe?.["Data uzyskania kwalifikacji"] || "";
				rowsData[i].kontaktowe = dialogData.kontaktowe || {};

				const closed = await dialogFrame.evaluate(() => {
					const btn = document.querySelector('button[label="Zamknij"]');
					if (!btn) return false;
					btn.scrollIntoView({ block: 'center', inline: 'center' });
					btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
					return true;
				});
				if (!closed) {
					await page.keyboard.press("Escape");
				}
				try {
					await dialogFrame.waitForSelector("div[role=\"dialog\"]", { hidden: true, timeout: 120000 });
				} catch (_) {
					// ignore close wait errors
				}
			}

			console.log("[13.3] Dialog data merged into rows.");
			break;
		}
		console.log("[14] No rows yet, sleeping 1s...");
		await new Promise((resolve) => setTimeout(resolve, 1000));
	}

	if (!rowsData.length) {
		console.log("[15] No rows after polling.");
		throw new Error("Nie wykryto wierszy tabeli po 30 próbach.");
	}

	console.log("[16] Logging rows data...");
	console.log(rowsData);
console.log("[17] Done.");
} catch (err) {
	console.error("Nie udało się pobrać wierszy z tabeli:", err?.message || err);
}

console.log("[18] Closing browser...");
await browser.close();
console.log("[19] Browser closed.");


