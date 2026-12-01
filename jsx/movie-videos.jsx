import { use } from "react";
import { API_URL } from "../app/(home)/page";


export async function getVideos(id) {
    const response = await fetch(`${API_URL}/${id}/videos`, {
        next: { revalidate: 3600 } // 1시간동안 캐시 유지
    });
    return response.json();
}

export default function MovieVideos({ id }) {
    const videos = use(id)
    return (
        <>
            {
                videos.slice(0,8).map((video) => (
                    <iframe
                    className="w-full aspect-video my-6"
                    key={video.id}
                    src={`https://youtube.com/embed/${video.key}`}
                    title={video.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    />
                ))
            }
        </>
    )
}