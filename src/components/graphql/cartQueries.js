import { gql } from '@apollo/client';

// --- Cart Queries & Mutations ---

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

export const GET_CART = gql`
  query GetCart($cartId: String!) {
    cart(cart_id: $cartId) {
      id
      items {
        id
        quantity
        product {
          sku
          name
          price { regularPrice { amount { value currency } } }
          small_image { url }
        }
      }
    }
  }
`;

export const UPDATE_QTY = gql`
  mutation UpdateCart($cartId: String!, $itemId: Float!, $quantity: Float!) {
    updateCartItems(
      input: { cart_id: $cartId, cart_items: [{ cart_item_id: $itemId, quantity: $quantity }] }
    ) {
      cart {
        items {
          id
          quantity
          product {
            sku
            name
            price { regularPrice { amount { value currency } } }
            small_image { url }
          }
        }
      }
    }
  }
`;

export const REMOVE_ITEM = gql`
  mutation RemoveItem($cartId: String!, $itemId: Float!) {
    removeItemFromCart(input: { cart_id: $cartId, cart_item_id: $itemId }) {
      cart {
        items {
          id
          quantity
          product {
            sku
            name
            price { regularPrice { amount { value currency } } }
            small_image { url }
          }
        }
      }
    }
  }
`;

export const CLEAR_CART = gql`
  mutation ClearCart($cartId: String!) {
    clearCart(input: { cart_id: $cartId }) {
      cart { items { id } }
    }
  }
`;

export const GET_PRODUCT_BY_SKU_LIKE = gql`
  query GetProductBySkuLike($sku: String!) {
    products(filter: { sku: { eq: $sku } }, pageSize: 20, currentPage: 1) {
      items {
        uid
        sku
        name
         special_price
        special_from_date
        special_to_date
        price {
          regularPrice { amount { value currency } }
        }
        description { html }
        image { url }
        stock_status
      }
    }
  }
`;
