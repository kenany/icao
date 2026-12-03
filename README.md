# icao

ICAO airport codes.

## Example

```javascript
import { icao } from 'icao';

icao['KOAK'];
// => [37.7211111111, -122.220555556]
```

## Installation

```bash
$ npm install icao
```

## API

```javascript
import { icao } from 'icao';
```

### `icao`

An _Object_ whose keys are ICAO codes and values are arrays with the latitude
and longitude of the airport that the ICAO code is assigned to.

## License

![public domain](http://i.creativecommons.org/p/mark/1.0/88x31.png)

This work (International Civil Aviation Organization airport codes, by the
[International Civil Aviation Organization](http://www.icao.int/)) is free of
known copyright restrictions to the extent of the author's knowledge.
