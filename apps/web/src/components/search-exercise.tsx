"use client";

import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import type { CatalogItem } from "@/lib/catalog-data";

const statusVariant: Record<
	CatalogItem["status"],
	"default" | "secondary" | "outline"
> = {
	Shipped: "default",
	"In progress": "secondary",
	Exploring: "outline",
};

function ResultCard({ item }: { item: CatalogItem }) {
	return (
		<Card className="h-full">
			<CardHeader>
				<CardTitle>{item.name}</CardTitle>
				<CardDescription>{item.description}</CardDescription>
			</CardHeader>
			<CardContent className="flex flex-wrap gap-1.5">
				<Badge variant={statusVariant[item.status]}>{item.status}</Badge>
				<Badge variant="outline">{item.category}</Badge>
				<Badge variant="outline">{item.owner}</Badge>
			</CardContent>
		</Card>
	);
}

function ResultSkeleton() {
	return (
		<Card className="h-full">
			<CardHeader>
				<Skeleton className="h-4 w-2/3" />
				<Skeleton className="h-3.5 w-full" />
			</CardHeader>
			<CardContent className="flex gap-1.5">
				<Skeleton className="h-5 w-16 rounded-full" />
				<Skeleton className="h-5 w-20 rounded-full" />
			</CardContent>
		</Card>
	);
}

export function SearchExercise() {
	const [query, setQuery] = useState("");

	// TODO: implement search against /api. Replace these placeholders with real state.
	const results: CatalogItem[] = [];
	const isLoading = false as boolean;
	const error = null as string | null;

	const resultLabel = isLoading
		? "Searching..."
		: `${results.length} ${results.length === 1 ? "result" : "results"}`;

	return (
		<main>
			<div className="mx-auto max-w-2xl space-y-6 p-6">
				<header className="space-y-1">
					<h1 className="font-medium">Pattern library search</h1>
					<p className="text-muted-foreground">
						Search the catalog by name, category, or owner.
					</p>
				</header>

				<section className="space-y-2">
					<InputGroup>
						<InputGroupAddon>
							<IconSearch />
						</InputGroupAddon>
						<InputGroupInput
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="Search patterns..."
							aria-label="Search patterns"
						/>
					</InputGroup>
					<p className="text-xs text-muted-foreground" aria-live="polite">
						{resultLabel}
					</p>
				</section>

				<section aria-busy={isLoading} aria-live="polite">
					{isLoading ? (
						<div className="grid gap-4 sm:grid-cols-2">
							<ResultSkeleton />
							<ResultSkeleton />
							<ResultSkeleton />
							<ResultSkeleton />
						</div>
					) : null}

					{!isLoading && error ? (
						<p className="text-sm text-destructive" role="alert">
							{error}
						</p>
					) : null}

					{!isLoading && !error && results.length === 0 ? (
						<p className="text-sm text-muted-foreground">No patterns found.</p>
					) : null}

					{!isLoading && !error && results.length > 0 ? (
						<ul className="grid gap-4 sm:grid-cols-2">
							{results.map((item) => (
								<li key={item.id}>
									<ResultCard item={item} />
								</li>
							))}
						</ul>
					) : null}
				</section>
			</div>
		</main>
	);
}
