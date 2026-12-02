import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

function getFixedCollectionParam(
	context: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
	optionName: string,
	transformType: 'passthrough' | 'mapValues',
): Record<string, any> {
	const param = context.getNodeParameter(paramName, itemIndex, {}) as { [key: string]: any[] };
	if (!param?.[optionName]?.length) return {};

	let result = param[optionName];
	if (transformType === 'mapValues') {
		result = result.map((item: any) => item.value).filter((value: any) => value !== '');
	}
	return result.length ? { [paramName]: result } : {};
}

export function buildActorInput(context: IExecuteFunctions, itemIndex: number): Record<string, any> {
	return {
		// Username(s) (usernames)
		...getFixedCollectionParam(context, 'usernames', itemIndex, 'values', 'mapValues'),
		// User's ID(s) (userIds)
		...getFixedCollectionParam(context, 'userIds', itemIndex, 'values', 'mapValues'),
		// User's URL(s) (urls)
		...getFixedCollectionParam(context, 'urls', itemIndex, 'values', 'mapValues'),
		// limit (limit)
		limit: context.getNodeParameter('limit', itemIndex),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "Username(s)",
    "name": "usernames",
    "description": "Username(s) of TikTok users to scrape. Ex: nike",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": "",
            "placeholder": "nike"
          }
        ]
      }
    ]
  },
  {
    "displayName": "User's ID(s)",
    "name": "userIds",
    "description": "User ID, get from other TikTok API data. Ex: 6714563164218679553",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "User's URL(s)",
    "name": "urls",
    "description": "User URL from TikTok. Ex: https://www.tiktok.com/@nickiminaj",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "values",
        "displayName": "Values",
        "values": [
          {
            "displayName": "Value",
            "name": "value",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  },
  {
    "displayName": "limit",
    "name": "limit",
    "description": "Soft limit of each userId, username, url. If actual result size >= limit. The scraper will stop.",
    "required": true,
    "default": 20,
    "type": "number",
    "typeOptions": {}
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];
