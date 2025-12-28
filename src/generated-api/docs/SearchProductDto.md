# SearchProductDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**query** | **string** | Search keywords | [default to undefined]
**fields** | **Array&lt;string&gt;** | Fields to search in | [optional] [default to undefined]
**mode** | **string** | Search mode: exact or fuzzy | [optional] [default to undefined]

## Example

```typescript
import { SearchProductDto } from '@networkstore/admin-api-client';

const instance: SearchProductDto = {
    query,
    fields,
    mode,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
