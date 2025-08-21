import { Component } from "react";
import DetailPost from "./DetailPost";

interface ListPostProps {
    id: number,
    title: string,
    content: string,
    author: string
}

interface ListPostState {
    posts: ListPostProps[]
}

export default class ListPost extends Component <object, ListPostState> {
    constructor (props: object) {
        super(props);
        this.state = {
            posts: [
                {id: 1, title: "Tại sao nên học ReactJS", content: "Dễ đi làm", author: "David"},
                {id: 2, title: "Props trong ReactJS", content: "Props giup truyen du lieu tur component con xuong component cha", author: "Linda"},
                {id: 3, title: "State trong ReactJS là gì?", content: "State giún friừ trang thái dây liêu bên trong một component", author: "David"}
            ]
        }
    }
    render() {
        return (
            <div>
                <h3>Danh sách bài viết</h3>
                {this.state.posts.map((post) => (
                    <DetailPost 
                        key={post.id}
                        id={post.id}
                        title= {post.title}
                        content = {post.content}
                        author = {post.author}
                    />
                ))}
                </div>
            )
        }
    }