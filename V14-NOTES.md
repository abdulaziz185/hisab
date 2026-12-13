# Hisab AI V14.0 (Stage 0) - what changed

Your data format is NOT changed. Same key (hisab3), same backups, same restore.

1. Removed the Google Fonts link (it blocked first paint on weak internet). Text uses the phone's own font.
2. Settings now shows "opens in X ms (average of last 10)" so we can measure speed before/after.
3. Coming back to the app no longer re-reads the whole database unless another tab actually changed it.
4. GitHub cloud backup now refuses to run if the backup repo is PUBLIC (it would expose customers and udhaar).
5. sw.js rewritten, cache name hisab140-cache. Open the app twice after uploading to get the new version.

## Upload (phone, GitHub website)
Repo > Add file > Upload files: index.html, sw.js, v13-5.html, V14-NOTES.md > Commit.
Do NOT delete anything. app.js and hisab-ai.js are unused leftovers; leave them for now.

## Roll back
v13-5.html is your exact previous app. To roll back, copy its content back into index.html.

## Next stages
1 new storage + verified migration, 2 ledger/withdrawals/expenses/dashboard, 3 purchases/suppliers/inventory,
4 repairs, 5 phone trading, 6 AI, 7 Supabase sync + backups, 8 tests.
