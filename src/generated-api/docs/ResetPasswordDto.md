# ResetPasswordDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**token** | **string** | Password reset token from email | [default to undefined]
**new_password** | **string** | New password (min 12 chars, must contain uppercase, lowercase, number, and special character) | [default to undefined]

## Example

```typescript
import { ResetPasswordDto } from '@networkstore/admin-api-client';

const instance: ResetPasswordDto = {
    token,
    new_password,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
