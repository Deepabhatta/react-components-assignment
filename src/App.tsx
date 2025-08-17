import React from "react";
import { InputField } from "./components/InputField";
import { DataTable, type Column } from "./components/DataTable";

// User type
type User = {
  id: string;
  name: string;
  age: number;
  role: string;
};

// Mock data
const ALL_USERS: User[] = [
  { id: "u-1", name: "Aanya Sharma", age: 24, role: "Engineer" },
  { id: "u-2", name: "Bhavesh Iyer", age: 29, role: "Designer" },
  { id: "u-3", name: "Chirag Patel", age: 35, role: "Manager" },
  { id: "u-4", name: "Deepa Rao", age: 22, role: "Intern" },
  { id: "u-5", name: "Eshan Khan", age: 31, role: "Engineer" },
  { id: "u-6", name: "Farah Naaz", age: 27, role: "QA" },
];

// DataTable columns
const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "role", title: "Role", dataIndex: "role", sortable: true },
];

export default function App() {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState<User[]>([]);
  const [password, setPassword] = React.useState("");

  // Filter users based on query
  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_USERS;
    return ALL_USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        String(u.age).includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-xl font-semibold text-gray-900">
            Components Demo — InputField & DataTable
          </h1>
          <p className="text-gray-600 text-sm">
            Search/filter users with <code>InputField</code> and browse them in{" "}
            <code>DataTable</code>.
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        {/* InputField Examples */}
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-medium">InputField Examples</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <InputField
              label="Search users"
              placeholder="Try: aanya, designer, 29..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              allowClear
              helperText="Filters the table below by name, role, or age."
            />

            <InputField
              label="Password (with toggle)"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              passwordToggle
            />

            <InputField
              label="Filled variant"
              placeholder="Filled"
              variant="filled"
            />

            <InputField
              label="Ghost variant (sm)"
              placeholder="Ghost"
              variant="ghost"
              size="sm"
            />

            <InputField
              label="With error"
              value="Wrong value"
              onChange={() => {}}
              invalid
              errorMessage="Please enter a valid value."
            />

            <InputField
              label="Disabled + loading"
              placeholder="Loading..."
              disabled
              loading
            />
          </div>
        </section>

        {/* DataTable */}
        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-medium">Users</h2>
            <div className="text-sm text-gray-600">
              {selected.length > 0 ? (
                <span>
                  Selected:{" "}
                  <span className="font-semibold">{selected.length}</span>
                </span>
              ) : (
                <span>Click rows to select (multi-select)</span>
              )}
            </div>
          </div>

          <DataTable<User>
            data={filtered}
            columns={columns}
            selectable
            selectionMode="multiple"
            onRowSelect={(rows) => setSelected(rows)}
            emptyMessage={query ? "No results for your search." : "No data"}
            rowKey={(row) => row.id}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-xs text-gray-500">
        Built with React, TypeScript & Tailwind.
      </footer>
    </div>
  );
}
