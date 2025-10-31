
import axios from 'axios';
import env from '@/config/env';

const ZERION_API_KEY = env.ZERION_API_KEY;

const zerionApi = axios.create({
  baseURL: 'https://api.zerion.io/v1',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Basic ${ZERION_API_KEY}`,
  },
});

export interface ZerionFungible {
  id: string;
  name: string;
  symbol: string;
  icon_url: string | null;
  quantity: {
    int: string;
    decimals: number;
    float: number;
    numeric: string;
  };
  price: number | null;
  value: number | null;
}

export interface ZerionNft {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  animation_url: string | null;
  collection_info: {
    name: string;
  };
  content: {
    preview: {
        url: string;
    }
  }
}

export interface ZerionPortfolio {
  total_value: number;
  fungibles: ZerionFungible[];
  nfts: ZerionNft[];
}

export async function getWalletPortfolio(walletAddress: string): Promise<ZerionPortfolio> {
  try {
    const response = await zerionApi.get(`/wallets/${walletAddress}/portfolio`);
    const data = response.data.data;

    const fungibles: ZerionFungible[] = data.attributes.positions_distribution_by_type.fungible.map((item: any) => ({
        id: item.fungible_info.id,
        name: item.fungible_info.name,
        symbol: item.fungible_info.symbol,
        icon_url: item.fungible_info.icon?.url,
        quantity: {
            int: item.quantity.int,
            decimals: item.quantity.decimals,
            float: item.quantity.float,
            numeric: item.quantity.numeric,
        },
        price: item.price,
        value: item.value,
    }));

    const nfts: ZerionNft[] = [];
    if (data.relationships.nfts.data) {
        const nftIds = data.relationships.nfts.data.map((nft: any) => nft.id).join(',');
        const nftResponse = await zerionApi.get(`/nfts?filter[ids]=${nftIds}`);
        nftResponse.data.data.forEach((nftData: any) => {
            nfts.push({
                id: nftData.id,
                name: nftData.attributes.name,
                description: nftData.attributes.description,
                image_url: nftData.attributes.content?.preview?.url,
                animation_url: nftData.attributes.content?.animated?.url,
                collection_info: {
                    name: nftData.attributes.collection_info?.name,
                },
                content: {
                    preview: {
                        url: nftData.attributes.content?.preview?.url
                    }
                }
            });
        });
    }


    return {
      total_value: data.attributes.total.positions,
      fungibles,
      nfts,
    };
  } catch (error) {
    console.error('Error fetching wallet portfolio from Zerion:', error);
    throw error;
  }
}

export async function getWalletNfts(walletAddress: string): Promise<ZerionNft[]> {
  try {
    const response = await zerionApi.get(`/wallets/${walletAddress}/nfts`);
    const nfts: ZerionNft[] = response.data.data.map((item: any) => ({
      id: item.id,
      name: item.attributes.name,
      description: item.attributes.description,
      image_url: item.attributes.content?.preview?.url,
      animation_url: item.attributes.content?.animated?.url,
      collection_info: {
        name: item.attributes.collection_info?.name,
      },
      content: {
        preview: {
            url: item.attributes.content?.preview?.url
        }
      }
    }));
    return nfts;
  } catch (error) {
    console.error('Error fetching wallet NFTs from Zerion:', error);
    throw error;
  }
}
