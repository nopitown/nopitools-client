// generated with @7nohe/openapi-react-query-codegen@4.0.0-beta.8

import { useSuspenseQuery, type UseSuspenseQueryOptions } from '@tanstack/react-query'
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
  ListIconRunsIconMeGetError,
  ListPostAssetsPostMeAssetsGetData,
  ListPostRunsPostMeGetData,
  ListPostRunsPostMeGetError,
} from '../requests/types.gen'
import * as Common from './common'

/**
 * Health
 */
export const useHealthHealthGetSuspense = <
  TData = NonNullable<Common.HealthHealthGetDefaultResponse>,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<HealthHealthGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseSuspenseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseHealthHealthGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      healthHealthGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data as TData,
      ) as TData,
    ...options,
  })
/**
 * List Icon Runs
 */
export const useListIconRunsIconMeGetSuspense = <
  TData = NonNullable<Common.ListIconRunsIconMeGetDefaultResponse>,
  TError = ListIconRunsIconMeGetError,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<ListIconRunsIconMeGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseSuspenseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseListIconRunsIconMeGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listIconRunsIconMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data as TData,
      ) as TData,
    ...options,
  })
/**
 * List Post Runs
 */
export const useListPostRunsPostMeGetSuspense = <
  TData = NonNullable<Common.ListPostRunsPostMeGetDefaultResponse>,
  TError = ListPostRunsPostMeGetError,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<ListPostRunsPostMeGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseSuspenseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseListPostRunsPostMeGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listPostRunsPostMeGet({ ...clientOptions, signal, throwOnError: true }).then(
        (response) => response.data as TData,
      ) as TData,
    ...options,
  })
/**
 * List Post Assets
 */
export const useListPostAssetsPostMeAssetsGetSuspense = <
  TData = NonNullable<Common.ListPostAssetsPostMeAssetsGetDefaultResponse>,
  TError = unknown,
  TQueryKey extends Array<unknown> = unknown[],
>(
  clientOptions: Options<ListPostAssetsPostMeAssetsGetData, true> = {},
  queryKey?: TQueryKey,
  options?: Omit<UseSuspenseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>,
) =>
  useSuspenseQuery<TData, TError>({
    queryKey: Common.UseListPostAssetsPostMeAssetsGetKeyFn(clientOptions, queryKey),
    queryFn: ({ signal }) =>
      listPostAssetsPostMeAssetsGet({
        ...clientOptions,
        signal,
        throwOnError: true,
      }).then((response) => response.data as TData) as TData,
    ...options,
  })
