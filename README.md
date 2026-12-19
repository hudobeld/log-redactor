# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/c/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=badge&utm_medium=readme)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/hudobeld/log-redactor/rank.svg)](https://make.fun/c/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=badge&utm_medium=readme)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/hudobeld/log-redactor/reward.svg)](https://make.fun/c/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=badge&utm_medium=readme)

Node 22 `main.ts` reads the log from `/input/<id>.in` and writes the
sanitized log to `/output/<id>.out`, replacing in exact order:
API keys `(sk|pk|mfk)_[A-Za-z0-9_-]{12,}` with `[KEY]`, emails with
`[EMAIL]`, and 16-digit card sequences with `[CARD]`. The text is
handled as latin1 so every non-matching byte, including multi-byte
UTF-8, CR LF line ends and a missing final newline, is preserved
byte for byte. Substring pre-checks measured slower than the regex
scans on the 1.8 MB practice log, so each pass runs plain; latin1
handling measured ~170 ms per practice run vs ~251 ms decoded UTF-8.
