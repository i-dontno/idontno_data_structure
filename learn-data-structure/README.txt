Learn Data Structures with idontno: static course website
=========================================================

What's inside
  index.html           Course home (modules, lessons, progress, Continue button)
  <lesson>.html        One page per lesson (22), each wrapping the original post
  assets/              site.css, site.js, data.js (course outline + search index), favicon.svg

How to open it
  Double-click index.html. It works straight from the folder with no server needed.

How to put it online (any static host)
  Netlify:       app.netlify.com/drop, then drag this whole folder onto the page.
  GitHub Pages:  push the folder's contents to a repository, then Settings > Pages > Deploy from branch.
  Your own host: upload every file and keep the folder structure the same.

How the lessons are built (template approach)
  Lesson pages are generated: do not edit <lesson>.html by hand.
    templates/lesson.html     the page structure shared by every lesson
    assets/lesson/lesson.css  styles shared by every lesson
    lessons/<slug>/           one lesson's own parts (content, styles, script, teacher data)
  After any change, run from the project folder:
    python tools/build.py           rebuilds the pages and the Blogger files (dist/blogger/)
    python tests/test_lessons.py    checks everything in a headless browser
  Details: assets/teacher/README.md (lessons) and assets/theme/README.md (colours).
  Lessons not yet moved to the template are still single hand-written pages.

Notes
  - Progress ("Mark as complete") is saved in each visitor's browser only.
    There are no accounts and no data is collected.
  - Press "/" on any page to jump to search.
  - All planned lessons are now written.
