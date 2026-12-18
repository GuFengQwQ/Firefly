# 地图数据

本地后台地图使用 [EndfieldHUD 的 WorldMap 数据](https://github.com/DDDuoDuo/EndfieldHUD/tree/97cab1497e3993d2f5018717448073e977ce1e69/Resources/WorldMap)，两个文件均保留原始二进制格式和坐标。渲染方式参考同一版本的 WorldMapRasterPainter。

- Countries.bin 使用 [Natural Earth 1:10m Admin 0 Countries 5.1.1](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/) 的公有领域数据。中国边界采用 [WGII](https://github.com/occultskyrong/wgii) 与[高德地图 AMap](https://lbs.amap.com/) 数据。坐标转换、周边衔接和数据说明见[上游来源记录](https://github.com/DDDuoDuo/EndfieldHUD/blob/97cab1497e3993d2f5018717448073e977ce1e69/Resources/WorldMap/Countries-SOURCES.json)。本地图仅供个人后台交互装饰。
- Terrain.bin 的等高线来自 NOAA National Centers for Environmental Information, 2022, [ETOPO 2022 15 Arc-Second Global Relief Model](https://doi.org/10.25921/fd45-gt74)，采用 CC0-1.0 授权。详见[上游来源记录](https://github.com/DDDuoDuo/EndfieldHUD/blob/97cab1497e3993d2f5018717448073e977ce1e69/Resources/WorldMap/SOURCES.json)。

## EndfieldHUD

MIT License

Copyright (c) 2026 DDDuoDuo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
