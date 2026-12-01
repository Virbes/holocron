// @ts-nocheck
import { Editor as TinyMCEEditor } from '@tinymce/tinymce-react';
import "tinymce/tinymce"; // núcleo
import "tinymce/icons/default";
import "tinymce/themes/silver";
import "tinymce/models/dom";
import "tinymce/plugins/link";
import "tinymce/plugins/table";
import "tinymce/plugins/lists";
import "tinymce/plugins/code";
import 'tinymce/plugins/advlist';
import 'tinymce/plugins/autolink';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/link';
import 'tinymce/plugins/charmap';
import 'tinymce/plugins/preview';
import 'tinymce/plugins/anchor';
import 'tinymce/plugins/searchreplace';
import 'tinymce/plugins/visualblocks';
import 'tinymce/plugins/code';
import 'tinymce/plugins/fullscreen';
import 'tinymce/plugins/insertdatetime';
import 'tinymce/plugins/media';
import 'tinymce/plugins/table';
import 'tinymce/plugins/help';
import 'tinymce/plugins/wordcount';

import type { } from '@/types';

interface Props {
    content: string;
    setContent: (newContent: string) => void;
    height?: number;
    disabled?: boolean;
    placeholder?: string;
}

// const apiKey = 'g12lkfnkul478h63s9d9y2jn99ic4v4dzy3pd8c4886xmbuf';

export const Editor = ({ content, setContent, height = 500, disabled = false, placeholder = '' }: Props) => {

    return (
        <>
            <TinyMCEEditor
                // apiKey={apiKey}
                licenseKey="gpl"
                disabled={disabled}

                value={content}
                onEditorChange={(newContent: string) => setContent(newContent)}

                init={{
                    skin_url: '/tinymce/skins/ui/oxide',
                    content_css: '/tinymce/skins/content/default/content.css',
                    height: height,
                    menubar: false,
                    plugins: [
                        'advlist', 'autolink', 'lists', 'link', 'charmap', 'preview',
                        'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
                        'insertdatetime', 'media', 'table', 'code', 'wordcount'
                    ],
                    toolbar: 'undo redo | blocks | ' +
                        'bold italic forecolor | alignleft aligncenter ' +
                        'alignright alignjustify | bullist numlist outdent indent | ' +
                        'removeformat',
                    content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
                    placeholder: placeholder
                }}
            />
        </>
    );
}