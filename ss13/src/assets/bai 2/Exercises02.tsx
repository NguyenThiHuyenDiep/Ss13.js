import { Component } from "react";

interface InforProps {
    id: number,
    name: string,
    date: string,
    location: string,
}

export default class Infor extends Component <object, InforProps> {
    constructor (props: object) {
        super(props);
        this.state = {
            id: 1,
            name: "Nguyễn Văn Sơn",
            date: "20/12/2023",
            location: "Thanh Xuân, Hà Nội"
        }
    }

    render () {
        return (
            <div>
                <h2>Thông tin cá nhân</h2>
                <p>id: {this.state.id}</p>
                <p>Họ và tên: {this.state.name}</p>
                <p>Ngày sinh: {this.state.date}</p>
                <p>Địa chỉ: {this.state.location}</p>
            </div>
        )
    }
}