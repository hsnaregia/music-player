import { showSlide, click, comeBack, move_around, artists_page_open } from '../src/scripts/actions.js';
import { fetch_data } from '../src/services/config.js';

showSlide(0);
click();
comeBack();
fetch_data();
move_around();
artists_page_open();
