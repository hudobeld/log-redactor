// Fastest Log Secret Redactor: mask API keys, emails and card numbers.
// Three regex passes in the brief's exact order (keys, then emails on the
// key-redacted text, then cards on both-redacted text), so replacement
// order semantics match text.replace(keys).replace(emails).replace(cards).
// The file is handled as latin1 (one byte = one char): every pattern names
// only ASCII, \b/\d are ASCII in JS without the u flag, and non-ASCII
// UTF-8 bytes pass through untouched, preserving the output byte for byte.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
let text = readFileSync('/input/' + name, 'latin1');

// Pass 1: API keys. (Substring pre-checks were measured slower than the
// regex scan itself on the 1.8 MB practice log, so each pass runs plain.)
text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
// Pass 2: emails, on the text with keys already replaced.
text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
// Pass 3: card numbers, on the text with keys and emails replaced.
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

writeFileSync('/output/' + name.replace(/\.in$/, '.out'), text, 'latin1');
