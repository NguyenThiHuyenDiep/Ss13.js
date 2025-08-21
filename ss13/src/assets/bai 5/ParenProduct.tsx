import { Component } from "react";
import ChildrenProduct from "./ChildrenProduct";

interface ProductProps {
    id: number,
    name: string,
    price: number,
    quantity: number
}

interface ProductState {
    product: ProductProps
}

export default class ParentProduct extends Component <{}, ProductState> {
    constructor (props: {}) {
        super(props);
        this.state = {
            product: {
                id: 1,
                name: "Bưởi ba roi",
                price: 12000,
                quantity: 6
            }
        }
    }
    render () {
        return (
            <div>
                <ChildrenProduct product= {this.state.product} />
            </div>
        )
    }
}