import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";

export function useContent() {
    const [contents, setContents] = useState([]);

    function refresh() {
        axios.get(`${BACKEND_URL}/api/v1/content`, {
            headers: {
                "Authorization": localStorage.getItem("token")
            }
        })
            .then((response) => {
                setContents(response.data.content)
            })
    }

    function deleteContent(contentId: string) {
        console.log("Deleting content with ID:", contentId);
        return axios.delete(`${BACKEND_URL}/api/v1/content`, {
            headers: {
                "Authorization": localStorage.getItem("token")
            },
            data: {
                contentId: contentId
            }
        })
        .then((response) => {
            console.log("Delete response:", response);
            // Force immediate refresh
            setTimeout(() => {
                refresh();
            }, 100);
        })
        .catch((error) => {
            console.error("Error deleting content:", error);
            // Try alternative approach - maybe the backend expects different field name
            if (error.response?.status === 400) {
                console.log("Trying alternative delete approach...");
                return axios.delete(`${BACKEND_URL}/api/v1/content`, {
                    headers: {
                        "Authorization": localStorage.getItem("token")
                    },
                    data: {
                        _id: contentId
                    }
                }).then((response) => {
                    console.log("Alternative delete response:", response);
                    setTimeout(() => {
                        refresh();
                    }, 100);
                });
            }
            throw error;
        });
    }

    useEffect(() => {
        refresh()
        let interval = setInterval(() => {
            refresh()
        }, 10 * 1000)

        return () => {
            clearInterval(interval);
        }
    }, [])

    return {contents, refresh, deleteContent};
}