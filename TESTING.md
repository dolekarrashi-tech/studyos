# StudyOS manual testing checklist

## Navigation and layout
- [ ] Open the overview and visit every navigation section.
- [ ] Confirm the active navigation item and breadcrumb update.
- [ ] At mobile width, open and close the sidebar.
- [ ] Check for horizontal overflow at 375px, 768px and desktop widths.
- [ ] Confirm reduced-motion preferences are respected.

## Planner
- [ ] Add a task with a title, subject, due date and priority.
- [ ] Complete and un-complete a task from the overview.
- [ ] Filter all, to-do and completed tasks.
- [ ] Delete a task and verify the task count updates.
- [ ] Refresh the page and verify tasks remain.

## Subjects
- [ ] Add a subject with a progress value and accent colour.
- [ ] Increase progress using the +5% control.
- [ ] Confirm progress never exceeds 100%.
- [ ] Remove a subject and verify the task subject selector updates.
- [ ] Try adding a duplicate subject name.

## Focus room
- [ ] Start, pause and resume a focus session.
- [ ] Change the duration to 25, 45 and 60 minutes.
- [ ] Reset a timer and verify the display and progress rings reset.
- [ ] Allow a short test session to complete and verify session totals update.

## Notes and persistence
- [ ] Save a note with a title and body.
- [ ] Delete a note.
- [ ] Refresh and confirm notes persist.
- [ ] Use the reset control and confirm the browser confirmation appears.

## Accessibility and browser checks
- [ ] Navigate controls with a keyboard.
- [ ] Confirm buttons and form controls have accessible labels.
- [ ] Confirm toast messages are announced through the status region.
- [ ] Check browser console for JavaScript errors.
- [ ] Test in current Chrome, Firefox or Edge.
