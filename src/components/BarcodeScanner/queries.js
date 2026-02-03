import { gql } from '@apollo/client';

export const GET_PRODUCT_BY_SKU_LIKE = gql`
  query GetProductBySkuLike($sku: String!) {
    products(
      filter: { sku: { eq: $sku } } 
      pageSize: 20
      currentPage: 1
      
    ) {
      items {
        uid
        name
        sku
        special_price
          special_from_date
        special_to_date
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
      filters {
        name
        filter_items_count
        request_var
        filter_items {
          label
          value_string
          items_count
        }
      }
    }
  }
`;
