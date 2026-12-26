import { startSlider, click, comeBack, move_around, artists_page_open } from '../src/scripts/actions.js';
import { fetch_data } from '../src/services/config.js';

startSlider();
click();
comeBack();
fetch_data();
move_around();
artists_page_open();
