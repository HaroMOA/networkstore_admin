# CreateReviewDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**product_id** | **number** | Product ID to review | [default to undefined]
**order_id** | **number** | Order ID (for verified purchase) | [optional] [default to undefined]
**rating** | **number** | Rating from 1 to 5 stars | [default to undefined]
**title** | **string** | Review title | [optional] [default to undefined]
**comment** | **string** | Review comment/content | [optional] [default to undefined]
**images** | **Array&lt;string&gt;** | Array of image URLs | [optional] [default to undefined]

## Example

```typescript
import { CreateReviewDto } from '@networkstore/admin-api-client';

const instance: CreateReviewDto = {
    product_id,
    order_id,
    rating,
    title,
    comment,
    images,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
