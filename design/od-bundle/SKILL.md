# Somnary design skill (for agents)
1. Read docs/DESIGN_SYSTEM_2026.md first. It is the binding reference.
2. Use only tokens from design/od-bundle/tokens.json — never inline colours or fonts.
3. Data (doses, grades, counts, table numerals) uses JetBrains Mono. Text uses Inter. Display uses Inter Tight.
4. Grade chips: text label + colour; never colour alone; unknown = "Not enough evidence" slate chip.
5. White ground; #f7f9fc only for panels; 6px cards/4px controls; focus 2px #1a66f0 offset 2px.
6. Accessibility is the acceptance bar: WCAG 2.2 AA, contrast >= 4.5:1, 44px targets mobile, reduced-motion safe.
7. Never add serif, pills photography, emoji icons, gradient blobs, or rounded-3xl-everything. If it looks AI-slop, it is: stop and revise.
8. Evidence: state the grade, cite the study (ledger row), no ungraded claims.
