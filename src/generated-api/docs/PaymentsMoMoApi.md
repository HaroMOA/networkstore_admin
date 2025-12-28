# PaymentsMoMoApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**momoControllerGetResultCodeDescription**](#momocontrollergetresultcodedescription) | **GET** /api/v1/payments/momo/result-codes | Get MoMo Result Code Description|
|[**momoControllerHandleIPN**](#momocontrollerhandleipn) | **POST** /api/v1/payments/momo/ipn | MoMo IPN Callback|
|[**momoControllerHandleReturn**](#momocontrollerhandlereturn) | **GET** /api/v1/payments/momo/return | MoMo Return URL|
|[**momoControllerQueryTransaction**](#momocontrollerquerytransaction) | **GET** /api/v1/payments/momo/query | Query MoMo Transaction|

# **momoControllerGetResultCodeDescription**
> momoControllerGetResultCodeDescription()

Get human-readable description for MoMo result code

### Example

```typescript
import {
    PaymentsMoMoApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new PaymentsMoMoApi(configuration);

let code: string; // (default to undefined)

const { status, data } = await apiInstance.momoControllerGetResultCodeDescription(
    code
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **code** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** |  |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **momoControllerHandleIPN**
> momoControllerHandleIPN(momoControllerHandleIPNRequest)

Receive payment notification from MoMo. This endpoint is called by MoMo server, not by client.

### Example

```typescript
import {
    PaymentsMoMoApi,
    Configuration,
    MomoControllerHandleIPNRequest
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new PaymentsMoMoApi(configuration);

let momoControllerHandleIPNRequest: MomoControllerHandleIPNRequest; //

const { status, data } = await apiInstance.momoControllerHandleIPN(
    momoControllerHandleIPNRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **momoControllerHandleIPNRequest** | **MomoControllerHandleIPNRequest**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | IPN received successfully |  -  |
|**400** | Invalid IPN data or signature |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **momoControllerHandleReturn**
> momoControllerHandleReturn()

Handle redirect from MoMo after payment. Redirects user to frontend with payment result.

### Example

```typescript
import {
    PaymentsMoMoApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new PaymentsMoMoApi(configuration);

let orderId: string; // (default to undefined)
let resultCode: string; // (default to undefined)
let message: string; // (default to undefined)
let transId: string; // (default to undefined)

const { status, data } = await apiInstance.momoControllerHandleReturn(
    orderId,
    resultCode,
    message,
    transId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] |  | defaults to undefined|
| **resultCode** | [**string**] |  | defaults to undefined|
| **message** | [**string**] |  | defaults to undefined|
| **transId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**302** | Redirect to frontend |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **momoControllerQueryTransaction**
> momoControllerQueryTransaction()

Query the status of a MoMo transaction

### Example

```typescript
import {
    PaymentsMoMoApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new PaymentsMoMoApi(configuration);

let orderId: string; // (default to undefined)
let requestId: string; // (default to undefined)

const { status, data } = await apiInstance.momoControllerQueryTransaction(
    orderId,
    requestId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **orderId** | [**string**] |  | defaults to undefined|
| **requestId** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Transaction status |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

