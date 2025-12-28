# ChangePasswordDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**current_password** | **string** | Current password | [default to undefined]
**new_password** | **string** | New password (min 12 chars, must contain uppercase, lowercase, number, and special character) | [default to undefined]

## Example

```typescript
import { ChangePasswordDto } from '@networkstore/admin-api-client';

const instance: ChangePasswordDto = {
    current_password,
    new_password,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
