import { gql } from '@apollo/client';

export const CREATE_CART = gql`
  mutation {
    createEmptyCart
  }
`;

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
          quantity
          product {
            sku
            name
          }
        }
      }
    }
  }
`;
