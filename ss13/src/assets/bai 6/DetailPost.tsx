import { Component } from "react";
import "./Detail.css"

interface PostProps {
    id: number,
    title: string,
    content: string,
    author: string
}

export default class DetailPost extends Component <PostProps> {
    render () {
        const {id, title, content, author} = this.props;
        return (
            <div className="layout">
                <p>ID: {id}</p>
                <p>Title: {title}</p>
                <p>Content: {content}</p>
                <p>Author: {author}</p>
            </div>
        )
    }
}