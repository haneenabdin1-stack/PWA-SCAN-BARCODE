import { gql } from '@apollo/client';

export const ADD_TO_CART = gql`
    mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {
        addProductsToCart(
            cartId: $cartId
            cartItems: [{ sku: $sku, quantity: $quantity }]
        ) {
            cart {
                id
                items {
                    id
                    product {
                        name
                    }
                    quantity
                }
            }
        }
    }
`;
