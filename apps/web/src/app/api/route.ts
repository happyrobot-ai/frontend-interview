type CatalogItem = {
	id: string;
	name: string;
	description: string;
	category: string;
	owner: string;
	status: "Shipped" | "In progress" | "Exploring";
};

const catalogItems: CatalogItem[] = [
	{
		id: "command-menu",
		name: "Command menu",
		description:
			"A fast way to navigate, search, and run actions from anywhere.",
		category: "Navigation",
		owner: "Platform",
		status: "Shipped",
	},
	{
		id: "metrics-card",
		name: "Metrics card",
		description:
			"A compact view of a key metric with trend and supporting context.",
		category: "Data display",
		owner: "Insights",
		status: "Shipped",
	},
	{
		id: "activity-feed",
		name: "Activity feed",
		description:
			"Chronological updates that help teams understand what changed.",
		category: "Data display",
		owner: "Core product",
		status: "In progress",
	},
	{
		id: "filter-bar",
		name: "Filter bar",
		description:
			"Composable filters for narrowing down a dense list of results.",
		category: "Forms",
		owner: "Platform",
		status: "Shipped",
	},
	{
		id: "empty-state",
		name: "Empty state",
		description: "A clear next step for screens that do not have content yet.",
		category: "Feedback",
		owner: "Design systems",
		status: "Shipped",
	},
	{
		id: "data-table",
		name: "Data table",
		description:
			"Sortable, scannable rows for working with structured information.",
		category: "Data display",
		owner: "Insights",
		status: "In progress",
	},
	{
		id: "date-picker",
		name: "Date picker",
		description:
			"A keyboard-friendly control for selecting a single date or range.",
		category: "Forms",
		owner: "Design systems",
		status: "Shipped",
	},
	{
		id: "notification-center",
		name: "Notification center",
		description: "A focused inbox for alerts, mentions, and product updates.",
		category: "Communication",
		owner: "Core product",
		status: "Exploring",
	},
	{
		id: "command-palette",
		name: "Command palette",
		description: "A searchable set of contextual actions for power users.",
		category: "Navigation",
		owner: "Platform",
		status: "Exploring",
	},
	{
		id: "loading-skeleton",
		name: "Loading skeleton",
		description:
			"A quiet placeholder that preserves layout while content arrives.",
		category: "Feedback",
		owner: "Design systems",
		status: "Shipped",
	},
	{
		id: "bulk-actions",
		name: "Bulk actions",
		description: "A deliberate workflow for updating many records at once.",
		category: "Interaction",
		owner: "Core product",
		status: "In progress",
	},
	{
		id: "inspector-panel",
		name: "Inspector panel",
		description:
			"A contextual side panel for reviewing details without losing your place.",
		category: "Navigation",
		owner: "Insights",
		status: "Exploring",
	},
];

export async function GET() {
	await new Promise<null>((resolve) => setTimeout(() => resolve(null), 2_000));

	return Response.json(catalogItems);
}
