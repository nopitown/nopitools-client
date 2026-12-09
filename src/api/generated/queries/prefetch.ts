// generated with @7nohe/openapi-react-query-codegen@4.0.0-beta.8

import { type FetchQueryOptions, type QueryClient } from '@tanstack/react-query'
import {
  healthHealthGet,
  listIconRunsIconMeGet,
  listPostAssetsPostMeAssetsGet,
  listPostRunsPostMeGet,
  type Options,
} from '../requests/sdk.gen'
import type {
  HealthHealthGetData,
  ListIconRunsIconMeGetData,
  ListPostAssetsPostMeAssetsGetData,
  ListPostRunsPostMeGetData,
} from '../requests/types.gen'
import * as Common from './common'

/**
 * Health
 */
export const prefetchUseHealthHealthGet = (
  queryClient: QueryClient,
  clientOptions: Options<HealthHealthGetData, true> = {},
  options?: Omit<
    FetchQueryOptions<Common.HealthHealthGetDefaultResponse>,
    'queryKey' | 'queryFn'
  >,
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseHealthHealthGetKeyFn(clientOptions),
    queryFn: ({ signal }) =>
      healthHealthGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data,
      ),
    ...options,
  })
/**
 * List Icon Runs
 */
export const prefetchUseListIconRunsIconMeGet = (
  queryClient: QueryClient,
  clientOptions: Options<ListIconRunsIconMeGetData, true> = {},
  options?: Omit<
    FetchQueryOptions<Common.ListIconRunsIconMeGetDefaultResponse>,
    'queryKey' | 'queryFn'
  >,
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseListIconRunsIconMeGetKeyFn(clientOptions),
    queryFn: ({ signal }) =>
      listIconRunsIconMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data,
      ),
    ...options,
  })
/**
 * List Post Runs
 */
export const prefetchUseListPostRunsPostMeGet = (
  queryClient: QueryClient,
  clientOptions: Options<ListPostRunsPostMeGetData, true> = {},
  options?: Omit<
    FetchQueryOptions<Common.ListPostRunsPostMeGetDefaultResponse>,
    'queryKey' | 'queryFn'
  >,
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseListPostRunsPostMeGetKeyFn(clientOptions),
    queryFn: ({ signal }) =>
      listPostRunsPostMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data,
      ),
    ...options,
  })
/**
 * List Post Assets
 */
export const prefetchUseListPostAssetsPostMeAssetsGet = (
  queryClient: QueryClient,
  clientOptions: Options<ListPostAssetsPostMeAssetsGetData, true> = {},
  options?: Omit<
    FetchQueryOptions<Common.ListPostAssetsPostMeAssetsGetDefaultResponse>,
    'queryKey' | 'queryFn'
  >,
) =>
  queryClient.prefetchQuery({
    queryKey: Common.UseListPostAssetsPostMeAssetsGetKeyFn(clientOptions),
    queryFn: ({ signal }) =>
      listPostAssetsPostMeAssetsGet({
        ...clientOptions,
        signal,
        throwOnError: true,
      }).then((response) => response.data),
    ...options,
  })
