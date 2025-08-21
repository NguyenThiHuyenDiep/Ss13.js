import { Component } from "react";

interface ProductProps {
    id: number,
    name: string,
    price: number,
    quantity: number,
}

interface ChildrenProps {
    product: ProductProps
}

export default class ChildrenProduct extends Component <ChildrenProps> {
    render () {
        const {id, name, price, quantity} = this.props.product;
        return (
            <div>
                <h3>Dữ liệu trong component con</h3>
                <p>Id: {id}</p>
                <p>Name: {name}</p>
                <p>price: {price}đ</p>
                <p>Quantity: {quantity}</p>
            </div>
        )
    }
}