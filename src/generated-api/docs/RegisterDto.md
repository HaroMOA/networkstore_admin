# RegisterDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**full_name** | **string** | Full name of the user | [default to undefined]
**email** | **string** | User email address | [default to undefined]
**phone** | **string** | Phone number (10-20 digits) - Optional | [optional] [default to undefined]
**password** | **string** | Password (min 12 chars, must contain uppercase, lowercase, number, and special character) | [default to undefined]

## Example

```typescript
import { RegisterDto } from '@networkstore/admin-api-client';

const instance: RegisterDto = {
    full_name,
    email,
    phone,
    password,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
