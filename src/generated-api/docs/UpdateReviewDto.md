# UpdateReviewDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rating** | **number** | Rating from 1 to 5 stars | [optional] [default to undefined]
**title** | **string** | Review title | [optional] [default to undefined]
**comment** | **string** | Review comment/content | [optional] [default to undefined]
**images** | **Array&lt;string&gt;** | Array of image URLs | [optional] [default to undefined]

## Example

```typescript
import { UpdateReviewDto } from '@networkstore/admin-api-client';

const instance: UpdateReviewDto = {
    rating,
    title,
    comment,
    images,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
