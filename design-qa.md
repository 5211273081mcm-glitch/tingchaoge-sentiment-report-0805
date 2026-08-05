# Design QA — 2026-08-04

## Comparison setup

- Source visual truth: `/var/folders/90/pl91xnj54p57sv2prylywn8m0000gp/T/TemporaryItems/NSIRD_screencaptureui_GwWLCQ/截屏2026-08-04 17.34.22.png`
- Implementation screenshot: `/Users/Lin/Desktop/舆情举报/tingchaoge-sentiment-dashboard/qa/implementation-venue-1392x618.png`
- Combined comparison evidence: `/Users/Lin/Desktop/舆情举报/tingchaoge-sentiment-dashboard/qa/venue-comparison.png`
- Bubble-chart evidence: `/Users/Lin/Desktop/舆情举报/tingchaoge-sentiment-dashboard/qa/implementation-bubble.png`
- Source pixels: 1392 × 618.
- Implementation comparison pixels: 1392 × 618.
- Browser CSS viewport during normalized venue capture: 1392 × 900; device pixel ratio 1; screenshot clipped to 1392 × 618.
- State: dark desktop report; venue section with 凌音 removed; full direct-link bubble dataset selected.

## Full-view comparison evidence

The source establishes the report's dark neutral surface, restrained borders, large Chinese section labels, four-row evidence structure, and generous spacing. The implementation preserves those tokens while intentionally changing the information architecture requested by the user: 群星之约 and 礼厅 form the first row, and 品牌总盘 becomes a full-width synthesis row. 凌音 is absent.

The new bubble chart follows the requested analytic grammar rather than the earlier platform-lane mock: x = publication time; y = exact public interaction magnitude on a log scale; color = platform; bubble diameter = log-scaled comment count. All 30 marks are direct, verified negative-post links.

## Focused-region comparison evidence

The user-provided source is already a focused venue-card crop, so no additional crop was required. The combined comparison checks typography, card chrome, evidence-row rhythm, border treatment, and the removal/reflow of the 凌音 module at equal pixel dimensions.

## Findings

- No actionable P0/P1/P2 findings remain.
- Typography: the Chinese hierarchy, optical weight, line height, and muted supporting copy remain consistent with the existing dark report system. The revised report title wraps without truncation at the tested desktop and 857px browser widths.
- Spacing/layout: the former 2×2 venue matrix is now an intentional 2+1 composition; the synthesis card spans the grid rather than leaving an empty fourth slot.
- Colors/tokens: chart colors are limited to three stable platform identities; structural grids and axes are neutral and thin. The venue cards retain restrained semantic top rules.
- Image quality/assets: no raster assets, placeholder art, handcrafted SVG, or decorative image approximation is used in these data/report modules.
- Copy/content: the title now includes singing capability, offline-image expectation, and governance risk without treating appearance itself as a remediable violation. Search-result links are removed from the public report.
- Interaction: platform filtering correctly returns 6 小红书 posts; the 07.30—08.04 filter correctly returns 26 posts; restoring all samples returns 30. Tooltips expose exact interaction/comment values and every plotted mark has a keyboard-accessible direct-post action.

## Comparison history

1. Earlier finding: the platform-lane bubble chart hid interaction magnitude and used issue color plus bubble area, making the encoding feel illustrative rather than analytical.
   - Fix: replaced platform lanes with a log interaction y-axis, platform colors, and comment-diameter encoding; removed halo/rank decoration and flattened the surrounding UI.
   - Post-fix evidence: `qa/implementation-bubble.png`; rendered chart contains all 30 direct negative-post marks.
2. Earlier finding: removing 凌音 from a 2×2 matrix would leave a visibly empty slot.
   - Fix: reflowed the remaining three modules into two peer venue cards plus one full-width brand synthesis card.
   - Post-fix evidence: `qa/implementation-venue-1392x618.png` and `qa/venue-comparison.png`.
3. Earlier finding: the headline omitted the persistent singing-quality and virtual-to-offline image gap.
   - Fix: changed the headline to “当虚拟滤镜撞上现实交付：听潮阁唱功、线下形象与组织治理的系统性压力测试” and rewrote the summary around objective variance and expectation management.

## Follow-up polish

- P3: if the evidence set grows beyond roughly 45 direct posts, add a local collision-management or density mode for same-day low-interaction clusters.

## Implementation checklist

- [x] Remove 凌音 module.
- [x] Reflow the remaining venue cards without an empty grid cell.
- [x] Replace the bubble-chart encoding with time × interaction magnitude × comments × platform.
- [x] Plot all 30 verified direct negative-post links by default.
- [x] Remove public search-entry links and canonicalize Xiaohongshu/Douyin detail routes.
- [x] Add an automated direct-link-route regression test.
- [x] Verify filters, build, tests, and the desktop visual state.

final result: passed
