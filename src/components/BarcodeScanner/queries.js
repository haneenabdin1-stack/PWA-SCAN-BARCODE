import { gql } from '@apollo/client';

export const GET_PRODUCT_BY_SKU = gql`
    query GetProductBySku($sku: String!) {
        products(filter: { sku: { eq: $sku } }) {
            items {
                id
                name
                sku
                price {
                    regularPrice {
                        amount {
                            value
                            currency
                        }
                    }
                }
                description {
                    html
                }
                image {
                    url
                }
                stock_status
            }
        }
    }
`;
