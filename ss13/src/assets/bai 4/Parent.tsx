import { Component } from "react";
import Children_Comp from "./Children_Comp";

interface ParentState {
    name: string;
}

export default class Parent_Comp extends Component <object, ParentState> {
    constructor(props: object) {
        super(props);
        this.state = {
            name: "Nguyễn Văn Nam"
        };
    }
    render() {
        return (
            <div>
                <h2>Họ và tên bên Component cha: {this.state.name}</h2>
                <Children_Comp name = {this.state.name} />
            </div>
        )
    }
}