# ReviewsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**reviewsControllerAddReply**](#reviewscontrolleraddreply) | **POST** /api/v1/reviews/{id}/reply | Add admin reply to review|
|[**reviewsControllerApprove**](#reviewscontrollerapprove) | **POST** /api/v1/reviews/{id}/approve | Approve review (admin only)|
|[**reviewsControllerCreate**](#reviewscontrollercreate) | **POST** /api/v1/reviews | Create a new review|
|[**reviewsControllerFindAll**](#reviewscontrollerfindall) | **GET** /api/v1/reviews | Get all reviews with filters|
|[**reviewsControllerFindAllAdmin**](#reviewscontrollerfindalladmin) | **GET** /api/v1/reviews/admin/all | Get all reviews (Admin - including pending)|
|[**reviewsControllerFindOne**](#reviewscontrollerfindone) | **GET** /api/v1/reviews/{id} | Get review by ID|
|[**reviewsControllerGetProductStats**](#reviewscontrollergetproductstats) | **GET** /api/v1/reviews/products/{productId}/stats | Get product rating statistics|
|[**reviewsControllerMarkHelpful**](#reviewscontrollermarkhelpful) | **POST** /api/v1/reviews/{id}/helpful | Mark review as helpful|
|[**reviewsControllerReject**](#reviewscontrollerreject) | **POST** /api/v1/reviews/{id}/reject | Reject review (admin only)|
|[**reviewsControllerRemove**](#reviewscontrollerremove) | **DELETE** /api/v1/reviews/{id} | Delete review (owner or admin)|
|[**reviewsControllerUpdate**](#reviewscontrollerupdate) | **PATCH** /api/v1/reviews/{id} | Update review (owner only)|

# **reviewsControllerAddReply**
> reviewsControllerAddReply(adminReplyDto)


### Example

```typescript
import {
    ReviewsApi,
    Configuration,
    AdminReplyDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)
let adminReplyDto: AdminReplyDto; //

const { status, data } = await apiInstance.reviewsControllerAddReply(
    id,
    adminReplyDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **adminReplyDto** | **AdminReplyDto**|  | |
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**200** | Reply added successfully |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerApprove**
> reviewsControllerApprove()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)

const { status, data } = await apiInstance.reviewsControllerApprove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**200** | Review approved successfully |  -  |
|**400** | Review already approved |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerCreate**
> reviewsControllerCreate(createReviewDto)


### Example

```typescript
import {
    ReviewsApi,
    Configuration,
    CreateReviewDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let createReviewDto: CreateReviewDto; //

const { status, data } = await apiInstance.reviewsControllerCreate(
    createReviewDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createReviewDto** | **CreateReviewDto**|  | |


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
|**201** | Review created successfully |  -  |
|**400** | Bad request - Invalid data or product not purchased |  -  |
|**409** | Conflict - User already reviewed this product |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerFindAll**
> reviewsControllerFindAll()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let productId: number; //Filter by product ID (optional) (default to undefined)
let userId: number; //Filter by user ID (optional) (default to undefined)
let rating: 1 | 2 | 3 | 4 | 5; //Filter by rating (1-5) (optional) (default to undefined)
let status: 'all' | 'approved' | 'pending' | 'rejected'; //Filter by approval status (optional) (default to undefined)
let verified: 'all' | 'true' | 'false'; //Filter by verified purchase (optional) (default to undefined)
let search: string; //Search in title and comment (optional) (default to undefined)
let sortBy: 'created_at' | 'rating' | 'helpful_count'; //Sort by field (optional) (default to undefined)
let sortOrder: 'asc' | 'desc'; //Sort order (optional) (default to undefined)
let page: number; //Page number (optional) (default to undefined)
let limit: number; //Items per page (optional) (default to undefined)

const { status, data } = await apiInstance.reviewsControllerFindAll(
    productId,
    userId,
    rating,
    status,
    verified,
    search,
    sortBy,
    sortOrder,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productId** | [**number**] | Filter by product ID | (optional) defaults to undefined|
| **userId** | [**number**] | Filter by user ID | (optional) defaults to undefined|
| **rating** | [**1 | 2 | 3 | 4 | 5**]**Array<1 &#124; 2 &#124; 3 &#124; 4 &#124; 5>** | Filter by rating (1-5) | (optional) defaults to undefined|
| **status** | [**&#39;all&#39; | &#39;approved&#39; | &#39;pending&#39; | &#39;rejected&#39;**]**Array<&#39;all&#39; &#124; &#39;approved&#39; &#124; &#39;pending&#39; &#124; &#39;rejected&#39;>** | Filter by approval status | (optional) defaults to undefined|
| **verified** | [**&#39;all&#39; | &#39;true&#39; | &#39;false&#39;**]**Array<&#39;all&#39; &#124; &#39;true&#39; &#124; &#39;false&#39;>** | Filter by verified purchase | (optional) defaults to undefined|
| **search** | [**string**] | Search in title and comment | (optional) defaults to undefined|
| **sortBy** | [**&#39;created_at&#39; | &#39;rating&#39; | &#39;helpful_count&#39;**]**Array<&#39;created_at&#39; &#124; &#39;rating&#39; &#124; &#39;helpful_count&#39;>** | Sort by field | (optional) defaults to undefined|
| **sortOrder** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Sort order | (optional) defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to undefined|
| **limit** | [**number**] | Items per page | (optional) defaults to undefined|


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
|**200** | Reviews retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerFindAllAdmin**
> reviewsControllerFindAllAdmin()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let productId: number; //Filter by product ID (optional) (default to undefined)
let userId: number; //Filter by user ID (optional) (default to undefined)
let rating: 1 | 2 | 3 | 4 | 5; //Filter by rating (1-5) (optional) (default to undefined)
let status: 'all' | 'approved' | 'pending' | 'rejected'; //Filter by approval status (optional) (default to undefined)
let verified: 'all' | 'true' | 'false'; //Filter by verified purchase (optional) (default to undefined)
let search: string; //Search in title and comment (optional) (default to undefined)
let sortBy: 'created_at' | 'rating' | 'helpful_count'; //Sort by field (optional) (default to undefined)
let sortOrder: 'asc' | 'desc'; //Sort order (optional) (default to undefined)
let page: number; //Page number (optional) (default to undefined)
let limit: number; //Items per page (optional) (default to undefined)

const { status, data } = await apiInstance.reviewsControllerFindAllAdmin(
    productId,
    userId,
    rating,
    status,
    verified,
    search,
    sortBy,
    sortOrder,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productId** | [**number**] | Filter by product ID | (optional) defaults to undefined|
| **userId** | [**number**] | Filter by user ID | (optional) defaults to undefined|
| **rating** | [**1 | 2 | 3 | 4 | 5**]**Array<1 &#124; 2 &#124; 3 &#124; 4 &#124; 5>** | Filter by rating (1-5) | (optional) defaults to undefined|
| **status** | [**&#39;all&#39; | &#39;approved&#39; | &#39;pending&#39; | &#39;rejected&#39;**]**Array<&#39;all&#39; &#124; &#39;approved&#39; &#124; &#39;pending&#39; &#124; &#39;rejected&#39;>** | Filter by approval status | (optional) defaults to undefined|
| **verified** | [**&#39;all&#39; | &#39;true&#39; | &#39;false&#39;**]**Array<&#39;all&#39; &#124; &#39;true&#39; &#124; &#39;false&#39;>** | Filter by verified purchase | (optional) defaults to undefined|
| **search** | [**string**] | Search in title and comment | (optional) defaults to undefined|
| **sortBy** | [**&#39;created_at&#39; | &#39;rating&#39; | &#39;helpful_count&#39;**]**Array<&#39;created_at&#39; &#124; &#39;rating&#39; &#124; &#39;helpful_count&#39;>** | Sort by field | (optional) defaults to undefined|
| **sortOrder** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Sort order | (optional) defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to undefined|
| **limit** | [**number**] | Items per page | (optional) defaults to undefined|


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
|**200** | Reviews retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerFindOne**
> reviewsControllerFindOne()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)

const { status, data } = await apiInstance.reviewsControllerFindOne(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**200** | Review found |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerGetProductStats**
> reviewsControllerGetProductStats()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let productId: string; //Product ID (default to undefined)

const { status, data } = await apiInstance.reviewsControllerGetProductStats(
    productId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productId** | [**string**] | Product ID | defaults to undefined|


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
|**200** | Product rating statistics |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerMarkHelpful**
> reviewsControllerMarkHelpful()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)

const { status, data } = await apiInstance.reviewsControllerMarkHelpful(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**200** | Review marked as helpful |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerReject**
> reviewsControllerReject()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)

const { status, data } = await apiInstance.reviewsControllerReject(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**200** | Review rejected successfully |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerRemove**
> reviewsControllerRemove()


### Example

```typescript
import {
    ReviewsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)

const { status, data } = await apiInstance.reviewsControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**204** | Review deleted successfully |  -  |
|**403** | Forbidden - Not the review owner or admin |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reviewsControllerUpdate**
> reviewsControllerUpdate(updateReviewDto)


### Example

```typescript
import {
    ReviewsApi,
    Configuration,
    UpdateReviewDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ReviewsApi(configuration);

let id: string; //Review ID (default to undefined)
let updateReviewDto: UpdateReviewDto; //

const { status, data } = await apiInstance.reviewsControllerUpdate(
    id,
    updateReviewDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateReviewDto** | **UpdateReviewDto**|  | |
| **id** | [**string**] | Review ID | defaults to undefined|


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
|**200** | Review updated successfully |  -  |
|**403** | Forbidden - Not the review owner |  -  |
|**404** | Review not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

