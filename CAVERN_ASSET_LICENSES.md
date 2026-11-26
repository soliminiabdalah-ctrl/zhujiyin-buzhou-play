# 资产授权

下列 Poly Haven 模型和纹理采用 CC0 1.0。模型的近景和远景索引从原始网格生成，本地保存为 `.idx`。资产随源码保存在 `public/assets/`。 [Poly Haven 资产许可证](https://polyhaven.com/license) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

| 目录 | 用途 | 来源 |
| --- | --- | --- |
| `rock_face_01/` | 岩层扫描与纹理 | [Rock Face 01](https://polyhaven.com/a/rock_face_01) |
| `rock_09/` | 坍塌岩块及洞内岩缘 | [Rock 09](https://polyhaven.com/a/rock_09) |
| `boulder_01/` | 湖中和入口附近的风化岩块，2K 材质 | [Boulder 01](https://polyhaven.com/a/boulder_01) |
| `coast_rocks_05/` | 东岸有凹蚀的灰岩岩台，2K 材质 | [Coast Rocks 05](https://polyhaven.com/a/coast_rocks_05) |
| `rock_moss_set_01/` | 带苔碎石 | [Rock Moss Set 01](https://polyhaven.com/a/rock_moss_set_01) |
| `rock_boulder_dry/` | 洞壳及钙华材质变体 | [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry) |
| `dry_ground_rocks/` | 地表与浅水河床 | [Dry Ground Rocks](https://polyhaven.com/a/dry_ground_rocks) |
| `rocky_terrain_02/` | 第 4–8 轮的地表素材 | [Rocky Terrain 02](https://polyhaven.com/a/rocky_terrain_02) |

洞壳、钙华、瀑布岩台、刻石、根系、法线生成、粒子和摄影机路径由项目代码生成。开发参考帧属于其各自权利人。两处新扫描岩的近景网格已压紧存放在 glTF，远景索引随资产提供。重新生成时可将 Poly Haven 的两份原始 2K glTF 包放入同一目录，再运行 `node tests/bake-shore-scans.mjs <原始资产目录>`。

Three.js、其附加模块及内含的 meshoptimizer 用于渲染、导出与离线减面。许可证随工程附上。 [Three.js MIT](https://github.com/mrdoob/three.js/blob/dev/LICENSE) · [meshoptimizer MIT](https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md)

