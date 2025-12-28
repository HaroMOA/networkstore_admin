# CartApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**cartControllerAddToCart**](#cartcontrolleraddtocart) | **POST** /api/v1/cart/items | Add product to cart|
|[**cartControllerClearCart**](#cartcontrollerclearcart) | **DELETE** /api/v1/cart | Clear cart|
|[**cartControllerGetCart**](#cartcontrollergetcart) | **GET** /api/v1/cart | Get current cart|
|[**cartControllerMergeCart**](#cartcontrollermergecart) | **POST** /api/v1/cart/merge | Merge guest cart into user cart|
|[**cartControllerRemoveCartItem**](#cartcontrollerremovecartitem) | **DELETE** /api/v1/cart/items/{id} | Remove item from cart|
|[**cartControllerUpdateCartItem**](#cartcontrollerupdatecartitem) | **PATCH** /api/v1/cart/items/{id} | Update cart item quantity|
|[**cartControllerValidateCart**](#cartcontrollervalidatecart) | **GET** /api/v1/cart/validate | Validate cart|

# **cartControllerAddToCart**
> cartControllerAddToCart(addToCartDto)

Add a product to cart or increase quantity if already exists. Requires authentication. Validates stock availability.

### Example

```typescript
import {
    CartApi,
    Configuration,
    AddToCartDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

let addToCartDto: AddToCartDto; //

const { status, data } = await apiInstance.cartControllerAddToCart(
    addToCartDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **addToCartDto** | **AddToCartDto**|  | |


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
|**201** | Product added to cart successfully |  -  |
|**400** | Bad request - Invalid data, insufficient stock, or product unavailable |  -  |
|**401** | Unauthorized - Authentication required |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cartControllerClearCart**
> cartControllerClearCart()

Remove all items from current cart.

### Example

```typescript
import {
    CartApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

const { status, data } = await apiInstance.cartControllerClearCart();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | Cart cleared successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cartControllerGetCart**
> object cartControllerGetCart()

Retrieve current cart for authenticated user. Returns null if no cart exists.

### Example

```typescript
import {
    CartApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

const { status, data } = await apiInstance.cartControllerGetCart();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**object**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Cart retrieved successfully or null if no cart exists |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cartControllerMergeCart**
> cartControllerMergeCart()

Merge guest session cart into authenticated user cart after login. Called automatically by auth service.

### Example

```typescript
import {
    CartApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

const { status, data } = await apiInstance.cartControllerMergeCart();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | Carts merged successfully |  -  |
|**401** | Unauthorized - Authentication required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cartControllerRemoveCartItem**
> cartControllerRemoveCartItem()

Remove a specific item from cart by item ID.

### Example

```typescript
import {
    CartApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

let id: number; //Cart item ID (default to undefined)

const { status, data } = await apiInstance.cartControllerRemoveCartItem(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] | Cart item ID | defaults to undefined|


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
|**200** | Item removed successfully |  -  |
|**404** | Cart item not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cartControllerUpdateCartItem**
> cartControllerUpdateCartItem(updateCartItemDto)

Update quantity of existing cart item. Validates stock and ownership.

### Example

```typescript
import {
    CartApi,
    Configuration,
    UpdateCartItemDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

let id: number; //Cart item ID (default to undefined)
let updateCartItemDto: UpdateCartItemDto; //

const { status, data } = await apiInstance.cartControllerUpdateCartItem(
    id,
    updateCartItemDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateCartItemDto** | **UpdateCartItemDto**|  | |
| **id** | [**number**] | Cart item ID | defaults to undefined|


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
|**200** | Cart item updated successfully |  -  |
|**400** | Bad request - Insufficient stock or invalid quantity |  -  |
|**404** | Cart item not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **cartControllerValidateCart**
> any cartControllerValidateCart()

Validate cart items before checkout. Checks product availability, stock, and price changes.

### Example

```typescript
import {
    CartApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CartApi(configuration);

const { status, data } = await apiInstance.cartControllerValidateCart();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**any**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Validation result |  -  |
|**400** | Cart is empty |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

