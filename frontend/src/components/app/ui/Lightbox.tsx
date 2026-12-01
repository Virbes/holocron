// @ts-nocheck
import Lightbox from "yet-another-react-lightbox";
import type { SlideImage } from "yet-another-react-lightbox";

import Captions from "yet-another-react-lightbox/plugins/captions";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Video from "yet-another-react-lightbox/plugins/video";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";


interface LightBoxProps {
    images: SlideImage[];
    open: boolean;
    handler: () => void;
    [key: string]: unknown;
}

export const LightBox = ({ images, open, handler, ...props }: LightBoxProps) => {

    if (!images) return null;

    return (
        <Lightbox
            open={open}
            close={handler}
            slides={images}
            styles={{ container: { backgroundColor: "rgba(0, 0, 0, .85)" } }}

            plugins={[Captions, Fullscreen, Slideshow, Thumbnails, Video, Zoom]}

            {...props}
        />
    )
}