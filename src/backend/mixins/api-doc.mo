mixin () {
  public query func getApiDoc() : async Text {
    "# Kika Rescates — Backend API\n" #
    "\n" #
    "## Purpose\n" #
    "\n" #
    "This canister is the backend for **Kika Rescates**, a non-profit animal-rescue foundation in Córdoba Capital, Argentina. The public website is a single-page marketing and adoption site: it presents adoptable animals, a rescue-report form, donation information and contact links. All user-facing actions (adoption inquiries, urgent rescue reports, donations) are handed off to WhatsApp or Instagram from the browser; the canister itself stores no animal, adoption, donation or report data.\n" #
    "\n" #
    "The backend therefore exposes only two capabilities:\n" #
    "\n" #
    "1. **Access control** — Internet Identity sign-in and a role registry (admin / user / guest).\n" #
    "2. **OQL data-intelligence interface** — a discoverable `schema()` and a JSON `execute()` query endpoint. Because no entities are registered, `schema()` returns an empty entity list and `execute()` can only run queries that reference no tables.\n" #
    "\n" #
    "## Public methods\n" #
    "\n" #
    "### `schema() : async Text` (query)\n" #
    "\n" #
    "Returns a JSON document describing the queryable entities. This deployment registers **no entities**, so the document lists an empty set of tables. Callers that cannot read an entity never see it in the schema.\n" #
    "\n" #
    "### `execute(qJson : Text) : async Result` (query)\n" #
    "\n" #
    "Runs an OQL query expressed as a JSON string and returns a typed Candid result. With no entities registered there is nothing to query; a query that references a table fails. An unparseable query traps with `OQL: invalid query — <detail>`.\n" #
    "\n" #
    "### `_initialize_access_control() : async ()` (update)\n" #
    "\n" #
    "Registers the caller. The **first** non-anonymous caller to invoke it becomes `#admin`; every later non-anonymous caller becomes `#user`. Anonymous callers are ignored (no role is recorded). Calling it again for an already-registered principal is a no-op.\n" #
    "\n" #
    "### `_internet_identity_sign_in_start() : async Blob` (update)\n" #
    "\n" #
    "Begins an Internet Identity attribute-verification challenge and returns the challenge blob. Used by the frontend sign-in flow.\n" #
    "\n" #
    "### `_internet_identity_sign_in_finish() : async Result<(), Error>` (update)\n" #
    "\n" #
    "Completes the challenge started by `_internet_identity_sign_in_start`. On success it also registers the caller (same first-caller-becomes-admin rule as `_initialize_access_control`). Returns `#ok` or `#err` with a verification error.\n" #
    "\n" #
    "### `getCallerUserRole() : async UserRole` (query)\n" #
    "\n" #
    "Returns the caller's role: `#admin`, `#user`, or `#guest` (anonymous callers are always `#guest`). A signed-in principal that has never registered **traps** with `User is not registered`.\n" #
    "\n" #
    "### `assignCallerUserRole(user : Principal, role : UserRole) : async ()` (update)\n" #
    "\n" #
    "Assigns `role` to `user`. Only an admin may call this; any other caller traps with `Unauthorized: Only admins can assign user roles`.\n" #
    "\n" #
    "### `isCallerAdmin() : async Bool` (query)\n" #
    "\n" #
    "Returns `true` only when the caller is a registered `#admin`. Anonymous callers get `false`; an unregistered signed-in principal traps with `User is not registered`.\n" #
    "\n" #
    "## Authentication and authorization\n" #
    "\n" #
    "- **Anonymous callers** are treated as `#guest`. They may call `schema()` and `execute()` (which expose no data here) and `_initialize_access_control()` (ignored).\n" #
    "- **Signed-in callers** must register before role-guarded calls succeed. Registration happens through the app's own frontend sign-in (`_internet_identity_sign_in_finish`) or a direct `_initialize_access_control()` call. A principal that never signed in through this app is unregistered even if it belongs to the owner, and a principal derived against a different origin is a different principal.\n" #
    "- **Roles:** `#admin` (full authority, can assign roles), `#user` (registered member), `#guest` (anonymous).\n" #
    "- **Identity derivation:** the frontend pins an Internet Identity derivation origin, published at `/.well-known/ii-derivation-origin` when available. An agent already holding the user's Internet Identity authorization derives the correct per-app principal against that origin (for example `icp identity link web <name> --app <host>`). Such a delegation acts with the user's full authority in this app until it expires.\n" #
    "\n" #
    "## Units and encodings\n" #
    "\n" #
    "- `schema()` returns UTF-8 JSON text.\n" #
    "- `execute()` takes a UTF-8 JSON string and returns a Candid `Result` value.\n" #
    "- `UserRole` is a Candid variant: `#admin`, `#user`, `#guest`.\n" #
    "- `Principal` values are standard IC principals; pass them as Candid `principal`.\n" #
    "- No timestamps, amounts or blobs are stored or returned by this backend.\n" #
    "\n" #
    "## Lifecycle and polling\n" #
    "\n" #
    "- `schema()` and `execute()` are read-only queries; poll them freely.\n" #
    "- Sign-in is a two-step challenge (`_internet_identity_sign_in_start` then `_internet_identity_sign_in_finish`); the challenge is transient and must be completed in the same session.\n" #
    "- There are no background jobs, timers or asynchronous state transitions to poll.\n" #
    "\n" #
    "## Mutation retry safety\n" #
    "\n" #
    "- `_initialize_access_control()` is idempotent for an already-registered principal; retrying is safe.\n" #
    "- `assignCallerUserRole` overwrites the target's role; retrying with the same arguments is safe.\n" #
    "- `_internet_identity_sign_in_start` issues a fresh challenge each call; do not retry `_internet_identity_sign_in_finish` with a stale challenge.\n" #
    "\n" #
    "## Errors and gotchas\n" #
    "\n" #
    "- `getCallerUserRole` and `isCallerAdmin` **trap** (`User is not registered`) for a signed-in but unregistered principal — register first.\n" #
    "- `assignCallerUserRole` traps for non-admins.\n" #
    "- `execute` traps on malformed JSON (`OQL: invalid query — ...`).\n" #
    "- The backend stores no animal, adoption, donation or rescue-report data; those flows live entirely in the frontend and hand off to WhatsApp/Instagram."
  };
};
