console.log("Hello, World!");

// If no LFS attributes are listed, you likely don't need Git LFS.
// In that case, we can remove just the unnecessary pre-push hook:
// rm .git/hooks/pre-push
// Then:
// git push origin main
// This does not delete your code or Git commits. It only removes the hook that is blocking your push.
