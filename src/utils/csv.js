/**
 * Parse CSV text into an array of LeadInput objects matching backend/main.py.
 * Supports quoted fields containing commas and flexible header casing.
 */
function parseCsvLine(line) {
  const fields = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

export function parseLeadsCsv(csvText) {
  const lines = csvText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error('CSV file must include a header row and at least one lead row.');
  }

  const rawHeaders = parseCsvLine(lines[0]).map((h) =>
    h.toLowerCase().replace(/[^a-z0-9]/g, '')
  );

  const findIndex = (...aliases) =>
    rawHeaders.findIndex((header) => aliases.includes(header));

  const idx = {
    name: findIndex('name', 'leadname', 'fullname'),
    role: findIndex('role', 'title', 'jobtitle'),
    company: findIndex('company', 'account', 'organization'),
    dealValue: findIndex('dealvalue', 'value', 'budget', 'estimatedbudget', 'amount'),
    pricingVisits: findIndex('pricingvisits', 'visits', 'pricingviews'),
    daysStalled: findIndex('daysstalled', 'stalleddays', 'daysnoreply'),
    inquiry: findIndex('inquiry', 'message', 'signal', 'activity', 'notes'),
  };

  if (idx.name === -1 || idx.company === -1 || idx.inquiry === -1) {
    throw new Error(
      'CSV must include at least "name", "company", and "inquiry" columns.'
    );
  }

  const leads = [];
  for (let r = 1; r < lines.length; r += 1) {
    const cols = parseCsvLine(lines[r]);
    const name = cols[idx.name] || '';
    const company = cols[idx.company] || '';
    const inquiry = cols[idx.inquiry] || '';

    if (!name || !company || !inquiry) continue;

    const rawValue = idx.dealValue !== -1 ? cols[idx.dealValue] : '10000';
    const dealValue = Number(String(rawValue).replace(/[^0-9.]/g, '')) || 10000;
    const pricingVisits =
      idx.pricingVisits !== -1 ? parseInt(cols[idx.pricingVisits], 10) || 0 : 0;
    const daysStalled =
      idx.daysStalled !== -1 ? parseInt(cols[idx.daysStalled], 10) || 0 : 0;

    leads.push({
      name,
      role: (idx.role !== -1 && cols[idx.role]) || 'Decision Maker',
      company,
      dealValue,
      pricingVisits,
      daysStalled,
      inquiry,
    });
  }

  if (leads.length === 0) {
    throw new Error('No valid lead rows were found in the CSV file.');
  }

  return leads;
}
