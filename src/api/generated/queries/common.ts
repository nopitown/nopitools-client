// generated with @7nohe/openapi-react-query-codegen@4.0.0-beta.8

import { type UseQueryResult } from '@tanstack/react-query'
import {
  healthHealthGet,
  iconMeIconMePost,
  listIconRunsIconMeGet,
  listPostAssetsPostMeAssetsGet,
  listPostRunsPostMeGet,
  type Options,
  postMePostMePost,
} from '../requests/sdk.gen'
import type {
  HealthHealthGetData,
  ListIconRunsIconMeGetData,
  ListPostAssetsPostMeAssetsGetData,
  ListPostRunsPostMeGetData,
} from '../requests/types.gen'

export type HealthHealthGetDefaultResponse = Awaited<
  ReturnType<typeof healthHealthGet>
>['data']
export type HealthHealthGetQueryResult<
  TData = HealthHealthGetDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>

export const useHealthHealthGetKey = 'HealthHealthGet'
export const UseHealthHealthGetKeyFn = (
  clientOptions: Options<HealthHealthGetData, true> = {},
  queryKey?: Array<unknown>,
) => [useHealthHealthGetKey, ...(queryKey ?? [clientOptions])]

export type ListIconRunsIconMeGetDefaultResponse = Awaited<
  ReturnType<typeof listIconRunsIconMeGet>
>['data']
export type ListIconRunsIconMeGetQueryResult<
  TData = ListIconRunsIconMeGetDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>

export const useListIconRunsIconMeGetKey = 'ListIconRunsIconMeGet'
export const UseListIconRunsIconMeGetKeyFn = (
  clientOptions: Options<ListIconRunsIconMeGetData, true> = {},
  queryKey?: Array<unknown>,
) => [useListIconRunsIconMeGetKey, ...(queryKey ?? [clientOptions])]

export type ListPostRunsPostMeGetDefaultResponse = Awaited<
  ReturnType<typeof listPostRunsPostMeGet>
>['data']
export type ListPostRunsPostMeGetQueryResult<
  TData = ListPostRunsPostMeGetDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>

export const useListPostRunsPostMeGetKey = 'ListPostRunsPostMeGet'
export const UseListPostRunsPostMeGetKeyFn = (
  clientOptions: Options<ListPostRunsPostMeGetData, true> = {},
  queryKey?: Array<unknown>,
) => [useListPostRunsPostMeGetKey, ...(queryKey ?? [clientOptions])]

export type ListPostAssetsPostMeAssetsGetDefaultResponse = Awaited<
  ReturnType<typeof listPostAssetsPostMeAssetsGet>
>['data']
export type ListPostAssetsPostMeAssetsGetQueryResult<
  TData = ListPostAssetsPostMeAssetsGetDefaultResponse,
  TError = unknown,
> = UseQueryResult<TData, TError>

export const useListPostAssetsPostMeAssetsGetKey = 'ListPostAssetsPostMeAssetsGet'
export const UseListPostAssetsPostMeAssetsGetKeyFn = (
  clientOptions: Options<ListPostAssetsPostMeAssetsGetData, true> = {},
  queryKey?: Array<unknown>,
) => [useListPostAssetsPostMeAssetsGetKey, ...(queryKey ?? [clientOptions])]

export type IconMeIconMePostMutationResult = Awaited<
  ReturnType<typeof iconMeIconMePost<true>>
>

export const useIconMeIconMePostKey = 'IconMeIconMePost'
export const UseIconMeIconMePostKeyFn = (mutationKey?: Array<unknown>) => [
  useIconMeIconMePostKey,
  ...(mutationKey ?? []),
]

export type PostMePostMePostMutationResult = Awaited<
  ReturnType<typeof postMePostMePost<true>>
>

export const usePostMePostMePostKey = 'PostMePostMePost'
export const UsePostMePostMePostKeyFn = (mutationKey?: Array<unknown>) => [
  usePostMePostMePostKey,
  ...(mutationKey ?? []),
]
