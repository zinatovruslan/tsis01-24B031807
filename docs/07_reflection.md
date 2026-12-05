# Reflection (400-600 words)

## From first prompt to launch
I started with the course slides and the submission guide, and asked an AI assistant (Claude, in a chat on claude.ai; I did not use a separate platform such as Bolt.new) to plan the work and generate a first version of the site from my real data: my KBTU major, my school, the subjects I completed, my hobbies and my plans. The first version already had the required structure: one page, eight sections, three languages, and language buttons that change the whole text and the html lang attribute.

After that the site changed a lot. I replaced the general text in the Projects section with my two real projects, GYB Booking System, where I am responsible for security, and the Currency Management course project, and I removed wording about vibe-coding from the site. I rewrote my plans in a more professional way: graduate, start as a Junior in testing, and grow to Test Lead. I turned the privacy statement into a short list. I also changed the visual design myself by replacing the CSS file, and then the AI refactored the code, which made app.js and the CSS shorter without changing how the page looks.

## What I verified
The most difficult part was the mobile version, because the sticky header with the menu wraps into several lines on a phone and takes much of the screen, and menu links scrolled the section under the header. I fixed it with a scroll margin and checked the page at 375 px and 320 px width, where there is no horizontal scrolling. Other problems found in the AI exchanges 04 to 06 were: white text on the light-blue accent in dark mode had poor contrast (2.6:1, fixed to 7.35:1), the script crashed if the texts file did not load (fixed with a guard and an English fallback), and the menu label for screen readers stayed in English on Kazakh and Russian pages (fixed with a translated label). Another AI assistant also made claims that I checked by running code; some were wrong, for example that the skip link has no outline, so I corrected or rejected them in the review table.

In total there are 19 tests in tests.csv: automated browser checks run locally, checks on the deployed HTTPS site, and one test with another person who found the Education section and switched to Kazakh without help. Every acceptance criterion has at least one test. I did not have supervision checkpoints with the teacher, so I do not claim any.

## Remaining limitations
The site is a single page without photos, so it does not show my photography. There is no contact form; people can reach me through the course channel in Microsoft Teams, because I do not want to publish a phone number or email. Kazakh and Russian are my own languages, but my English is B1, so some English phrases may sound simple. The site is on free hosting, which can have downtime or show limits. The name of the second tester was not recorded.

## Next improvement
The next improvement is to add a small gallery of my photographs with proper alt text and licenses, make the language buttons clearer for screen readers with full language names, and add a public link to GYB Booking System when the project is ready to be shown. I would also write the tests earlier, together with the acceptance criteria, instead of after the first version.
