# Python Learner

Learn Python by watching a small café app respond to code. The free Learn course has 25 lessons across six chapters, from the first print statement to generators, decorators, and asynchronous functions. Each guided step connects the active Python line, watched values, console output, and café preview.

## Run locally

Open `index.html` in a modern browser. The site includes its scripts, styles, and font and works offline. To use a local server with Python 3 installed, run the following from the project directory.

```sh
python -m http.server 4177 --bind 127.0.0.1
```

Open [the local preview](http://localhost:4177/). On Windows, `py` can be used in place of `python`.

## Lesson controls

| Control | What it does |
| --- | --- |
| Start | Plays the selected lesson from its first step. Completion is saved in this browser and the final frame stays visible. |
| Restart | Immediately plays the lesson from the beginning, including when paused. |
| Pause / Resume | Holds the current frame, then continues with its remaining time. |
| Speed | Sets the playback rate to 0.25×, 0.5×, 0.75×, or 1×. At 1× each frame lasts 1.6 seconds. |
| − / + | Zooms the lesson diagram out or in. Scroll inside the diagram to inspect an enlarged view. |
| Full screen | Expands the workspace. Use the same button to exit. |
| Back, Next step, or timeline | Selects a step manually. The course outline lets you jump to another lesson. |

Use the left and right arrow keys to step through a lesson, `R` to restart playback, and `/` to find a lesson. On smaller screens, the controls are pinned to the bottom. Light and dark themes and a reduced-motion setting are available.

## Project files

`course.js` contains the Python examples and their guided execution traces. `app.js` renders them in the browser. `index.html` and `style.css` define the workspace. The bundled Inter font is distributed under the terms in [Inter-LICENSE.txt](Inter-LICENSE.txt).
