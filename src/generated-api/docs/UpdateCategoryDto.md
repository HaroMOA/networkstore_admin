# UpdateCategoryDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**parent_id** | **number** | Parent category ID for nested categories (null for root level) | [optional] [default to undefined]
**name** | **string** | Category name | [optional] [default to undefined]
**description** | **string** | Category description | [optional] [default to undefined]
**image_url** | **string** | Category image URL | [optional] [default to undefined]
**display_order** | **number** | Display order (lower number &#x3D; higher priority) | [optional] [default to 0]
**is_active** | **boolean** | Whether category is active | [optional] [default to true]

## Example

```typescript
import { UpdateCategoryDto } from '@networkstore/admin-api-client';

const instance: UpdateCategoryDto = {
    parent_id,
    name,
    description,
    image_url,
    display_order,
    is_active,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
