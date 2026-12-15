# Globentra Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict PII Isolation**: Public visitors may submit `applications`, `membershipEnquiries`, and `contactMessages`, but may NEVER `get`, `list`, `update`, or `delete` any submitted record. Only verified administrators (`isAdmin()`) may read, search, filter, update status, or export PII-bearing submissions.
2. **Server Timestamp Enforcement**: Every public submission and admin mutation MUST enforce `createdAt == request.time` on creation and `updatedAt == request.time` on update.
3. **Immutable Audit Fields**: `referenceId` and `createdAt` cannot be modified after creation.
4. **Initial Workflow State Locking**: Public submissions to `applications` MUST have `status == 'New'` and `internalNotes == ''`; public submissions to `membershipEnquiries` MUST have `status == 'Pending Review'`, `feeQuoted == 15000`, `validityYears == 3`, and `internalNotes == ''`; public submissions to `contactMessages` MUST have `status == 'New'`.
5. **Catalog Write Protection**: `metalRates`, `projects`, `sectors`, and `siteSettings` are publicly readable (only published projects for non-admins) and strictly writable only by verified admins.
6. **Verified Email Admin Gate**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped owner email (`warrioranshul007@gmail.com`) or an existing `/admins/{request.auth.uid}` document.

## 2. Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Shadow Field Injection on Application Create**: Adding `"isAdminApproved": true` to `/applications/{id}` -> rejected by `keys().hasOnly(...)`.
2. **State Shortcutting on Application Create**: Submitting `/applications/{id}` with `"status": "Connected"` -> rejected by `incoming().status == 'New'`.
3. **Internal Notes Spoofing on Application Create**: Submitting `/applications/{id}` with pre-filled `"internalNotes": "Verified"` -> rejected by `incoming().internalNotes == ''`.
4. **Timestamp Forgery**: Submitting `/applications/{id}` with a client-backdated `createdAt` -> rejected by `incoming().createdAt == request.time`.
5. **ID Poisoning**: Creating `/applications/{id}` with a 250-char document ID or invalid characters (`../admins/hack`) -> rejected by `isValidId(id)`.
6. **Unauthenticated PII List**: Calling `list` on `/applications` without admin credentials -> rejected by `isAdmin()`.
7. **Unverified Email Admin Spoof**: Authenticated user with `email_verified == false` attempting to read `/applications` -> rejected by `request.auth.token.email_verified == true`.
8. **Self-Privilege Escalation**: Authenticated non-admin writing `/admins/{uid}` with `role: "super_admin"` -> rejected by `isAdmin()`.
9. **Membership Fee Tampering**: Submitting `/membershipEnquiries/{id}` with `feeQuoted: 0` or `status: "Active Partner"` -> rejected by `feeQuoted == 15000 && status == 'Pending Review'`.
10. **Metal Rate Tampering by Public User**: Public or non-admin user attempting to update `/metalRates/copper` -> rejected by `isAdmin()`.
11. **Unpublished Project Exfiltration**: Public `list` query on `/projects` without filtering `isPublished == true` -> rejected by `resource.data.isPublished == true || isAdmin()`.
12. **Resource Exhaustion (1MB String)**: Submitting `requirementDescription` with > 4000 characters -> rejected by `.size() <= 4000`.
