type ProjectVideoProps = { url: string; title: string; poster?: string };

const youtubeId = (url: string) =>
    url.match(
        /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/,
    )?.[1];

const ProjectVideo = ({ url, title, poster }: ProjectVideoProps) => {
    const id = youtubeId(url);

    if (id)
        return (
            <iframe
                className="w-full h-full border-0"
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title={title}
                loading="lazy"
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
            />
        );

    return (
        <video
            controls
            playsInline
            poster={poster}
            aria-label={title}
            className="w-full h-full object-cover"
        >
            <source src={url} />
        </video>
    );
};

export default ProjectVideo;
