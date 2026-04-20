Create a production-ready, highly detailed mobile UI/UX for “CivicVoice.in” — a participatory smart governance app that helps Indian citizens report civic issues and transparently track resolution.

Project intent:
Build a citizen-facing mobile app that is extremely easy to use for low to medium digital literacy users, visually trustworthy, and fast to navigate. The experience must feel modern, authoritative, and friendly. The UI should be optimized for seamless conversion into code, with every interaction state represented as its own distinct screen. Do not reuse the same screen for multiple states. Every navigation step, overlay, modal, bottom sheet, expanded state, confirmation state, empty state, loading state, and error state must be treated as a separate screen.

Core product context:
CivicVoice.in bridges citizens and municipal authorities by allowing users to report civic problems such as potholes, garbage, water leakage, drainage overflow, streetlight failure, illegal dumping, sewage issues, and broken infrastructure. Users should be able to place an issue on a map, add evidence, categorize it, submit it, and then track its lifecycle transparently from “Reported” to “Resolved.”

Global design system:
Use a modern, accessible, civic-tech visual style with high contrast, strong hierarchy, and clear affordances.
Primary brand color: Trust Blue #0056D2
Alert / unresolved / SLA risk color: Red-Orange
Success / resolved color: Green
Backgrounds: Crisp white for mobile surfaces, light gray #F8F9FA for secondary panels
Typography: Inter, Roboto, or San Francisco style sans-serif
Icons: Filled, universally recognizable icons with high cognitive clarity
Corner radius: Soft but structured
Shadows: Subtle, realistic elevation
Spacing: Generous and consistent
Accessibility: Large touch targets, readable labels, clear contrast, color plus icon redundancy, support for one-handed use

Navigation system:
The mobile app must have a persistent bottom navigation bar with four tabs:
1. Map
2. Community
3. Dashboard
4. Profile

A large floating “+” action button must be persistent on the main map experience for reporting a new issue.
Every time the user taps a tab, a new screen should be shown even if the content is similar. Treat each tab destination and each nested state as a separate screen in the output.
Any expanded map pin, bottom sheet, modal, search state, filter state, or form step should be its own screen.

Screen generation rules:
- Every interaction must lead to a new screen.
- Every navigation destination must have a unique screen.
- Every form step must be broken into separate screens, not a single long form.
- Every confirmation, success, edit, cancel, draft, validation error, loading, empty state, and permissions state must be separate screens.
- Use clear screen titles or file names in the output for each screen.
- Ensure transitions are intuitive and consistent.
- Preserve back navigation at every step.
- Design for real-world civic reporting behavior: quick reporting, low friction, trust, and status transparency.

Required mobile screens and interactions:

1. Splash / App Launch Screen
Show CivicVoice branding, trust-blue logo, and a subtle loading state.

2. Welcome / Intro Screen
Explain the purpose of the app in a simple, citizen-friendly way with one-line value propositions.

3. Location Permission Screen
Ask for map/location access with strong explanation of why it matters.

4. Notification Permission Screen
Ask for notification access for issue updates and SLA alerts.

5. Sign In / Continue as Guest Screen
Offer phone number login, OTP flow, and a guest preview mode if applicable.

6. OTP Verification Screen
Dedicated screen for entering and verifying OTP.

7. Home Map Screen
Full-screen interactive city map with colored pins:
- Red / orange pins for pending issues
- Green pins for resolved issues
- Optional category-based icons if needed
Include:
- Persistent bottom nav bar
- Large floating “+” button
- Map zoom controls
- Current location button
- Search bar
- Filter button
- Ward indicator
- Issue count summary chip

8. Map Search Screen
A dedicated search screen for finding neighborhoods, wards, landmarks, or issue types.

9. Map Filter Screen
A separate filter screen with options like:
- Category
- Status
- Ward
- Date
- Severity
- My reports only
- Nearby only

10. Category Quick Select Screen
A screen for choosing issue category with large tap-friendly cards:
Roads, Garbage, Water, Drainage, Streetlights, Sewage, Public Safety, Other.

11. Report Issue Step 1: Pin Drop Screen
User is asked to tap or drag a pin to the exact location.
Show map with instructions and a confirmation action.

12. Report Issue Step 2: Location Confirmation Screen
Show selected address, landmark, ward, and “Edit location” action.

13. Report Issue Step 3: Category Selection Screen
Single-purpose screen with category cards and iconography.

14. Report Issue Step 4: Photo Upload Screen
Allow camera capture and gallery upload.
Show:
- Large preview tiles
- Retake / Remove actions
- Upload progress state
- Optional image tips

15. Report Issue Step 5: Video Upload Screen
Optional dedicated screen for video evidence, separate from photo upload.

16. Report Issue Step 6: Problem Description Screen
Text input with character guidance, examples, and voice-to-text support if possible.

17. Report Issue Step 7: Severity / Urgency Screen
Let user choose urgency level using clear visual chips:
Low, Medium, High, Critical.
Include plain-language explanation.

18. Report Issue Step 8: Contact Preference Screen
Ask whether the user wants anonymous submission, notifications, or follow-up contact.

19. Report Issue Review Screen
A complete summary screen showing:
- Map location
- Category
- Description
- Media
- Severity
- Visibility settings
- Expected processing note
Include edit links for each section.

20. Submit Confirmation Screen
A clean confirmation screen after submission with a success state and issue reference number.

21. Submission Loading Screen
Dedicated processing state while the issue is being registered.

22. Submission Success Screen
Show issue ID, summary, next steps, and “View issue” action.

23. My Reports Screen
A personalized dashboard of all submitted issues with tabs:
- Open
- In Progress
- Resolved
- Rejected / Duplicate
Each row should show status, category, date, and ward.

24. My Reports Empty State Screen
A friendly empty state when the user has no submissions.

25. Issue Detail Screen
A dedicated issue page showing:
- Full map preview
- Title
- Category
- Address
- Status
- Timeline tracker
- Reporter info preferences
- Authority assignment info
- Comments / updates
- Upvote button
- Share issue button

26. Issue Status Timeline Screen
A dedicated full-screen timeline for:
Reported → Assigned → In Progress → Resolved
Each step must have timestamp, department, and notes.

27. Issue Comment / Updates Screen
A separate screen for public updates, municipal replies, and citizen comments.

28. Upvote / Community Support Screen
A screen showing support counts, community backing, and neighborhood visibility.

29. Share Issue Screen
A separate screen for sharing issue details via link, WhatsApp, or copy link.

30. Edit Draft Screen
Allow the user to return to unfinished report drafts and continue from where they left off.

31. Draft Saved Screen
Dedicated screen confirming autosave or manual save.

32. Notifications Screen
A full screen for issue alerts, updates, assignment changes, SLA reminders, and resolution notices.

33. Notification Detail Screen
A screen for opening a single notification and jumping to the relevant issue.

34. Community Screen
A civic feed showing nearby issues, trending local concerns, and popular neighborhood reports.

35. Community Issue Card Detail Screen
A focused detail screen for a community post/issue card from the feed.

36. Ward Performance Dashboard Screen
Include tabbed access to ward-level resolution performance.
Use simple ring charts and clear summary tiles for:
- Total issues reported
- Resolved issues
- Average resolution time
- Pending cases
- SLA compliance

37. Dashboard My Reports Screen
A separate dashboard tab focused only on the user’s reports with trend insights.

38. Insights Detail Screen
A drill-down screen for metrics such as category breakdown, weekly trends, or resolution speed.

39. Profile Screen
Include user identity, ward, language preference, notification preferences, saved reports, and help.

40. Settings Screen
A dedicated settings page with:
- Language
- Notifications
- Accessibility
- Privacy
- Location preferences
- Theme
- Logout

41. Language Selection Screen
Let the user choose English and relevant local language options with a dedicated screen.

42. Accessibility Settings Screen
Provide larger text, high-contrast mode, reduced motion, and simplified UI toggles.

43. Help / FAQ Screen
A structured help center with common questions about reporting and tracking civic issues.

44. Contact Support Screen
A separate support flow for submitting a query or complaint.

45. Offline / No Internet Screen
A dedicated graceful fallback screen that explains offline limitations and preserves drafts.

46. Error State Screen
A general error screen for network failures, upload failures, or map loading failures.

47. Permission Denied Screen
A dedicated fallback when location or notification permissions are denied.

48. Issue Closed / Resolved Screen
A happy-state screen showing the issue has been resolved and inviting feedback.

49. Feedback Screen
Allow the citizen to rate the resolution quality and leave a short comment.

50. Duplicate / Invalid Report Screen
A separate screen explaining if the report duplicates an existing issue or lacks sufficient information.

Interaction design requirements:
- Tapping any map pin must open a dedicated issue detail screen or bottom-sheet equivalent screen, but render it as a unique screen state.
- Long-pressing map should allow pin placement and open a new confirmation screen.
- The “+” button must always start the reporting flow from a new screen.
- Every step in the reporting flow should have only one primary action.
- Allow users to go back at every stage without losing progress.
- Save draft state automatically.
- Show loading states during upload, geocoding, and submission.
- Show visual progress indicators for long flows.
- Use progressive disclosure so the interface never feels overwhelming.
- Use clear microcopy in simple English.
- Prioritize trust, transparency, and ease of reporting.

Component style requirements:
- Buttons: Large, rounded, high contrast, obvious hierarchy
- Chips: Compact, readable, color-coded
- Cards: Clean, modular, status-driven
- Maps: Minimal clutter, only essential overlays
- Status labels: Use both color and text
- Timelines: Clear step-by-step visual hierarchy
- Charts: Simple ring charts, not cluttered dashboards
- Forms: One question per screen where possible

State requirements:
For each major screen, generate separate variants for:
- Default
- Loading
- Empty
- Error
- Success
- Disabled
- Partial data
- Validation error
- Offline state
- Permission blocked state

Output expectations:
Deliver a complete screen-by-screen mobile app structure that is ready to convert into code.
Each screen should be named clearly and individually.
Each interaction should be explicit.
Each navigation should be represented as a separate screen.
Do not merge multiple states into one screen.
Do not skip intermediate screens.
Make the report flow feel fast, structured, and intuitive.
Make the dashboard feel transparent and trustworthy.
Make the map experience the hero of the app.

Visual tone:
Civic, reliable, modern, calm, efficient, citizen-first, and transparent.

Optional but preferred:
Also propose a matching desktop municipal authority portal later, using the same design system, but keep this output focused on the citizen mobile app.