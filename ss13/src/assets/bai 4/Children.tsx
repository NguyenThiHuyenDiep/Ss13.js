import { Component } from "react";

interface nameProps {
    name: string,
}

export default class Children_Comp extends Component <nameProps> {
    render () {
        return (
            <div>
                <h2>Họ và tên bên Component con: {this.props.name}</h2>
            </div>
        )
    }
} 