# UpdateProductDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**category_id** | **number** | Category ID | [optional] [default to undefined]
**name** | **string** | Product name | [optional] [default to undefined]
**brand** | **string** | Brand name | [optional] [default to undefined]
**model** | **string** | Model number | [optional] [default to undefined]
**description** | **string** | Product description | [optional] [default to undefined]
**price** | **number** | Product price in VND | [optional] [default to undefined]
**compare_at_price** | **number** | Compare at price (original price before discount) | [optional] [default to undefined]
**sku** | **string** | Stock Keeping Unit (unique) | [optional] [default to undefined]
**stock_quantity** | **number** | Available stock quantity | [optional] [default to undefined]
**specifications** | **string** | Product specifications in JSON format | [optional] [default to undefined]
**primary_image** | **string** | Primary product image URL | [optional] [default to undefined]
**additional_images** | **Array&lt;string&gt;** | Additional product images (array of URLs) | [optional] [default to undefined]
**warranty_months** | **number** | Warranty period in months | [optional] [default to undefined]
**meta_title** | **string** | SEO meta title | [optional] [default to undefined]
**meta_description** | **string** | SEO meta description | [optional] [default to undefined]
**is_active** | **number** | Product active status (1 &#x3D; active, 0 &#x3D; inactive) | [optional] [default to undefined]

## Example

```typescript
import { UpdateProductDto } from '@networkstore/admin-api-client';

const instance: UpdateProductDto = {
    category_id,
    name,
    brand,
    model,
    description,
    price,
    compare_at_price,
    sku,
    stock_quantity,
    specifications,
    primary_image,
    additional_images,
    warranty_months,
    meta_title,
    meta_description,
    is_active,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
