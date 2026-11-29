# Repository size audit inventory

Snapshot `50708f7` · 29 November 2026 · All table values are bytes.

The historical totals count each blob once. When a blob has several paths, the
tables use a path present in the snapshot where possible, then a representative
historical path. For example, package data shared by `three/`, `node_modules/`
and `vendor/three/` usually appears under `three/`. The packed column is the
storage assigned to each blob in the original branch clone's pack, including
deltas, and excludes trees, commits and pack indexes. Disk savings are measured
in the [summary report](./REPOSITORY_SIZE.md).

## Storage by directory

| Directory          | Current files | Historical raw blobs | Baseline packed blobs |
| ------------------ | ------------: | -------------------: | --------------------: |
| `public/models`    | 1,201,761,258 |        1,166,848,031 |           469,127,234 |
| `GLTFs`            |             0 |        1,071,775,491 |           299,301,398 |
| `three`            |             0 |          424,526,502 |           307,822,100 |
| `public/images`    |    24,263,096 |           24,111,524 |            23,383,762 |
| `public/textures`  |    19,177,387 |           19,177,387 |            19,103,090 |
| `(root)`           |       154,056 |           14,506,421 |               684,784 |
| `ultrawideMonitor` |             0 |           14,010,101 |             4,125,098 |
| `desk0`            |             0 |            7,454,292 |             2,255,019 |
| `mouses`           |             0 |            7,434,228 |             2,088,126 |
| `tests`            |     2,183,057 |            6,275,020 |             4,742,513 |
| `docs`             |     1,207,766 |            4,401,369 |             2,903,617 |
| `16x9monitor`      |             0 |            2,957,654 |             1,019,435 |
| `keyboards`        |             0 |            2,825,320 |               811,257 |
| `legacy`           |       525,392 |            1,963,938 |                67,194 |
| `src`              |       389,835 |            1,462,526 |               147,640 |
| `desks`            |             0 |            1,139,484 |                   130 |
| `public/fonts`     |       698,449 |              698,449 |               315,807 |
| `roomFolder`       |             0 |              640,781 |               216,420 |
| `Model thumbnails` |             0 |              516,832 |               468,311 |
| `public/styles`    |       373,720 |              373,720 |                53,184 |
| `js`               |             0 |              281,699 |                91,702 |
| `vendor`           |       106,256 |              106,256 |                11,103 |
| `scripts`          |        32,068 |               80,868 |                14,176 |
| `monitors`         |             0 |               73,752 |                23,109 |
| `css`              |             0 |               30,309 |                 2,857 |
| `scss`             |             0 |                8,268 |                 2,099 |
| `node_modules`     |             0 |                5,130 |                 2,323 |
| `.github`          |           696 |                  696 |                   318 |

## Storage by extension

| Extension           | Current files | Historical raw blobs | Baseline packed blobs |
| ------------------- | ------------: | -------------------: | --------------------: |
| `.glb`              | 1,186,746,296 |        2,273,915,344 |           791,931,493 |
| `.png`              |    17,282,957 |          140,257,871 |           136,743,478 |
| `.jpg`              |    18,738,805 |           61,489,747 |            59,978,036 |
| `.gltf`             |    14,993,578 |           32,925,260 |            14,376,162 |
| `.bin`              |        18,984 |           31,494,986 |            11,654,758 |
| `.js`               |       945,725 |           22,024,965 |             4,050,851 |
| `.html`             |       558,193 |           18,856,474 |             1,610,496 |
| `.dae`              |             0 |           14,762,830 |             2,416,207 |
| `.dds`              |             0 |           14,245,356 |             3,935,218 |
| `.fbx`              |             0 |           13,805,491 |             4,705,766 |
| `.gif`              |    10,198,563 |           12,002,066 |            11,506,033 |
| `.mp3`              |             0 |           10,954,815 |            10,344,980 |
| `.vrm`              |             0 |           10,713,012 |             7,367,751 |
| `.webm`             |             0 |            9,709,464 |             9,691,724 |
| `.mp4`              |             0 |            8,916,032 |             8,847,790 |
| `.hdr`              |             0 |            8,759,734 |             7,170,825 |
| `.nrrd`             |             0 |            8,002,502 |             7,999,493 |
| `.mpd`              |             0 |            7,165,809 |               884,103 |
| `.json`             |       121,114 |            7,162,425 |             1,779,520 |
| `.ogg`              |             0 |            6,718,898 |             6,652,813 |
| `.obj`              |             0 |            6,233,358 |             1,853,102 |
| `.exr`              |             0 |            6,149,476 |             5,260,115 |
| `.3mf`              |             0 |            5,973,925 |             5,340,949 |
| `.prwm`             |             0 |            5,246,376 |             2,606,254 |
| `.zip`              |             0 |            4,492,181 |             4,490,569 |
| `Other (49 groups)` |     1,268,821 |           31,707,651 |            15,585,320 |

## 30 largest current files

| Rank | File                                                                                   |      Bytes | Cleanup  |
| ---: | -------------------------------------------------------------------------------------- | ---------: | -------- |
|    1 | `public/models/GLTFs/lamps/benq_screenbar_halo.glb`                                    | 49,936,852 | Retained |
|    2 | `public/models/GLTFs/YYadditional decorations/coffee cup.glb`                          | 24,876,716 | Retained |
|    3 | `public/models/GLTFs/rooms/Zroom textured.glb`                                         | 19,882,964 | Removed  |
|    4 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard nightRunner.glb` | 19,551,692 | Retained |
|    5 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard ypGrad.glb`      | 19,541,604 | Retained |
|    6 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard obw.glb`         | 19,266,920 | Retained |
|    7 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard wgr.glb`         | 19,257,260 | Retained |
|    8 | `public/models/GLTFs/monitors/16 9 monitor/apple_pro_display_xdr.glb`                  | 19,211,068 | Retained |
|    9 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard pbr.glb`         | 16,949,560 | Removed  |
|   10 | `public/models/keyboards/full_size_keyboard_allgrey.glb`                               | 16,785,620 | Removed  |
|   11 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard ygb.glb`                     | 16,327,368 | Retained |
|   12 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard ypGrad.glb`                  | 16,323,316 | Retained |
|   13 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard obw.glb`                     | 16,048,700 | Retained |
|   14 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard wgr.glb`                     | 16,039,352 | Retained |
|   15 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard 8008.glb`                    | 16,003,444 | Retained |
|   16 | `public/models/monitors/32x9_49Monitor.glb`                                            | 15,990,320 | Removed  |
|   17 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard allWhite.glb`                | 15,903,468 | Retained |
|   18 | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard allGrey.glb`                 | 15,899,228 | Retained |
|   19 | `public/models/GLTFs/computer towers/mac_studio.glb`                                   | 15,720,396 | Retained |
|   20 | `public/models/demo/myDeskSETUP.gltf`                                                  | 14,985,044 | Retained |
|   21 | `public/models/GLTFs/desks/output platform/output platform.glb`                        | 13,689,848 | Removed  |
|   22 | `public/models/GLTFs/desks/standing desks/standing desk 1 - 23.8Dx51.7Wx30.3H.glb`     | 13,644,040 | Retained |
|   23 | `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 nightRunner.glb`             | 13,496,948 | Retained |
|   24 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard white.glb`       | 13,323,832 | Retained |
|   25 | `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 obw.glb`                     | 13,212,560 | Retained |
|   26 | `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 wgr.glb`                     | 13,202,516 | Retained |
|   27 | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard allGrey.glb`     | 13,133,352 | Retained |
|   28 | `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 allWhite.glb`                | 13,065,988 | Retained |
|   29 | `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 allGrey.glb`                 | 13,062,708 | Retained |
|   30 | `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 minimalist.glb`              | 13,055,164 | Retained |

## 30 largest historical blobs

| Rank | Blob           | Representative path                                                                    |  Raw bytes | Packed bytes | Preferred trial |
| ---: | -------------- | -------------------------------------------------------------------------------------- | ---------: | -----------: | --------------- |
|    1 | `18bf8d9f16d1` | `public/models/GLTFs/lamps/benq_screenbar_halo.glb`                                    | 49,936,852 |   45,963,014 | Retained        |
|    2 | `e114100f5158` | `public/models/GLTFs/YYadditional decorations/coffee cup.glb`                          | 24,876,716 |      493,968 | Retained        |
|    3 | `9f69207d81d8` | `GLTFs/YYadditional decorations/coffee cup.glb`                                        | 24,868,188 |   23,712,297 | Removed         |
|    4 | `316023e4f880` | `public/models/GLTFs/rooms/Zroom textured.glb`                                         | 19,882,964 |    6,133,269 | Removed         |
|    5 | `ed939a734ab1` | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard nightRunner.glb` | 19,551,692 |    8,391,126 | Retained        |
|    6 | `cca6b116f15e` | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard ypGrad.glb`      | 19,541,604 |    8,386,184 | Retained        |
|    7 | `ca576c52965d` | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard obw.glb`         | 19,266,920 |    8,111,844 | Retained        |
|    8 | `b286fb209a8c` | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard wgr.glb`         | 19,257,260 |    8,094,367 | Retained        |
|    9 | `627c40dc2251` | `public/models/GLTFs/monitors/16 9 monitor/apple_pro_display_xdr.glb`                  | 19,211,068 |   10,241,586 | Retained        |
|   10 | `af83fb087519` | `GLTFs/keyboards/full size keyboards/full size keyboard nightRunner.glb`               | 17,099,520 |      495,212 | Removed         |
|   11 | `07a9b5864729` | `GLTFs/keyboards/full size keyboards/full size keyboard ypGrad.glb`                    | 17,075,308 |      473,954 | Removed         |
|   12 | `f41d76ac9842` | `public/models/GLTFs/keyboards/full size keyboards/full size keyboard pbr.glb`         | 16,949,560 |    5,166,470 | Removed         |
|   13 | `8acd7d01d9ec` | `GLTFs/keyboards/full size keyboards/full size keyboard wgr.glb`                       | 16,912,668 |      246,897 | Removed         |
|   14 | `c37177903f83` | `GLTFs/keyboards/full size keyboards/full size keyboard obw.glb`                       | 16,910,184 |    5,084,975 | Removed         |
|   15 | `a795a8cb80bf` | `public/models/keyboards/full_size_keyboard_allgrey.glb`                               | 16,785,620 |    4,976,317 | Removed         |
|   16 | `a3746ed40fa0` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard ygb.glb`                     | 16,327,368 |    7,073,924 | Retained        |
|   17 | `cd705afbd21d` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard ypGrad.glb`                  | 16,323,316 |      576,365 | Retained        |
|   18 | `77c7938c6ef2` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard obw.glb`                     | 16,048,700 |    6,796,351 | Retained        |
|   19 | `58f752a088e4` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard wgr.glb`                     | 16,039,352 |    6,784,418 | Retained        |
|   20 | `e74fa721612b` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard 8008.glb`                    | 16,003,444 |    6,775,000 | Retained        |
|   21 | `1be182365e71` | `public/models/monitors/32x9_49Monitor.glb`                                            | 15,990,320 |    4,126,025 | Removed         |
|   22 | `fe715fd12134` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard allWhite.glb`                | 15,903,468 |    6,651,680 | Retained        |
|   23 | `d0d94e350fff` | `public/models/GLTFs/keyboards/tkl keyboards/tkl keyboard allGrey.glb`                 | 15,899,228 |    6,641,147 | Retained        |
|   24 | `5d5ecccf6398` | `public/models/GLTFs/computer towers/mac_studio.glb`                                   | 15,720,396 |   11,073,069 | Retained        |
|   25 | `8d482f370f09` | `GLTFs/keyboards/full size keyboards/full size keyboard rgb.glb`                       | 15,447,204 |    1,834,130 | Removed         |
|   26 | `49a272955754` | `GLTFs/keyboards/full size keyboards/full size keyboard white.glb`                     | 15,187,176 |    4,930,509 | Removed         |
|   27 | `ae0d8ed98a38` | `public/models/demo/myDeskSETUP.gltf`                                                  | 14,985,044 |    5,311,954 | Retained        |
|   28 | `43c03484dbf3` | `three/examples/models/gltf/MetalRoughSpheres/glTF-Embedded/MetalRoughSpheres.gltf`    | 14,967,419 |    7,895,543 | Removed         |
|   29 | `f30e51f3bb75` | `GLTFs/keyboards/tkl keyboards/tkl keyboard ypGrad.glb`                                | 14,297,848 |      472,753 | Removed         |
|   30 | `25d877a56e15` | `GLTFs/keyboards/tkl keyboards/tkl keyboard ygb.glb`                                   | 14,284,624 |      456,212 | Removed         |

## Examples of assets already deleted at the baseline

These entries represent blob contents absent from the baseline checkout.
Renames of assets still present by content are excluded.

| Blob           | Representative historical path                                                      |  Raw bytes | Packed bytes |
| -------------- | ----------------------------------------------------------------------------------- | ---------: | -----------: |
| `9f69207d81d8` | `GLTFs/YYadditional decorations/coffee cup.glb`                                     | 24,868,188 |   23,712,297 |
| `7ecef5b0e9cf` | `three/examples/models/gltf/BoomBox/glTF-Binary/BoomBox.glb`                        | 11,249,908 |   11,152,625 |
| `43c03484dbf3` | `three/examples/models/gltf/MetalRoughSpheres/glTF-Embedded/MetalRoughSpheres.gltf` | 14,967,419 |    7,895,543 |
| `07e03982c8dd` | `three/examples/models/vrm/Alicia/AliciaSolid.vrm`                                  | 10,713,012 |    7,367,751 |
| `626ffb53e3c3` | `GLTFs/keyboards/full size keyboards/full size keyboard rgb.glb`                    | 13,160,080 |    5,776,348 |
| `a62b8f139384` | `GLTFs/keyboards/full size keyboards/full size keyboard white.glb`                  | 13,323,500 |    5,584,712 |
| `0ae98eb5dadc` | `GLTFs/keyboards/full size keyboards/full size keyboard white.glb`                  | 13,320,932 |    5,541,589 |
| `febafdcea1d5` | `GLTFs/keyboards/60 keyboards/60 Keyboard 2 8008.glb`                               | 12,685,712 |    5,356,685 |
| `9e550225a78c` | `GLTFs/keyboards/full size keyboards/full size keyboard allGrey.glb`                | 13,110,932 |    5,291,842 |
| `ebf2248c4eb3` | `GLTFs/music objects/blue_yeti (1).glb`                                             |  8,051,836 |    5,243,158 |
| `be4fab047d35` | `GLTFs/keyboards/60 keyboards/60 Keyboard 1 nightrunner.glb`                        | 12,022,388 |    5,233,157 |
| `64234b224697` | `GLTFs/keyboards/60 keyboards/60 Keyboard 1 ypGrad.glb`                             | 12,012,044 |    5,220,365 |

## Byte-identical current assets

SHA-256 matches identify identical bytes. Git stores one blob per group.
The cleanup retains an asset's required public path even when another alias
contains identical bytes.

| Bytes per file | Baseline paths with matching content                                                                                                                                                                                                                                                               |
| -------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     12,528,164 | `public/models/GLTFs/music objects/blue yeti.glb`<br>`public/models/GLTFs/music objects/microphone 1.glb`                                                                                                                                                                                          |
|      8,145,044 | `public/models/GLTFs/desks/standing desks/Zstanding desk 1 reference plane.glb`<br>`public/models/desks/standing_desk_1_reference_plane.glb`                                                                                                                                                       |
|      6,385,512 | `public/models/GLTFs/rooms/room 2 no roof.glb`<br>`public/models/rooms/room_2_no_roof.glb`                                                                                                                                                                                                         |
|      3,030,524 | `public/models/keyboards/60_Keyboard_1newnew.glb`<br>`public/models/keyboards/60_Keyboard_1test.glb`                                                                                                                                                                                               |
|      2,998,028 | `public/models/16x9Monitors/16x9MonitorDefault.glb`<br>`public/models/GLTFs/ZZZother/16x9 Monitor 1 textured.glb`                                                                                                                                                                                  |
|      1,141,108 | `public/models/GLTFs/desks/regular desk/Zregular desk 1 reference plane.glb`<br>`public/models/desks/regular_desk_1_reference_plane.glb`                                                                                                                                                           |
|        680,580 | `public/models/GLTFs/rooms/Zroom 2 reference plane.glb`<br>`public/models/rooms/room_2_reference_plane.glb`                                                                                                                                                                                        |
|         16,730 | `public/images/Model thumbnails/TKLKeyboardYPGrade.jpg`<br>`public/images/Model thumbnails/tkl keyboard ypGrad.jpg`                                                                                                                                                                                |
|         15,105 | `public/images/Model thumbnails/TKLKeyboardOBW.jpg`<br>`public/images/Model thumbnails/tkl keyboard obw.jpg`                                                                                                                                                                                       |
|         14,679 | `public/images/Model thumbnails/TKLKeyboardYGB.jpg`<br>`public/images/Model thumbnails/tkl keyboard ygb.jpg`                                                                                                                                                                                       |
|         14,591 | `public/images/Model thumbnails/custom desk zebrano.jpg`<br>`public/images/Model thumbnails/customDeskZebranoWood.jpg`                                                                                                                                                                             |
|         14,370 | `public/images/Model thumbnails/TKLKeyboardAllWhite.jpg`<br>`public/images/Model thumbnails/tkl keyboard allWhite.jpg`                                                                                                                                                                             |
|         14,347 | `public/images/Model thumbnails/TKLKeyboardWGR.jpg`<br>`public/images/Model thumbnails/tkl keyboard wgr.jpg`                                                                                                                                                                                       |
|         14,021 | `public/images/Model thumbnails/TKLKeyboardAllGrey.jpg`<br>`public/images/Model thumbnails/tkl keyboard allGrey.jpg`                                                                                                                                                                               |
|         13,427 | `public/images/Model thumbnails/TKLKeyboard8008.jpg`<br>`public/images/Model thumbnails/tkl keyboard 8008.jpg`                                                                                                                                                                                     |
|         12,078 | `public/images/Model thumbnails/custom desk italian oak.jpg`<br>`public/images/Model thumbnails/customDeskItalianOak.jpg`                                                                                                                                                                          |
|         11,667 | `public/images/Model thumbnails/custom desk alder.jpg`<br>`public/images/Model thumbnails/customDeskLightAlderwood.jpg`                                                                                                                                                                            |
|         10,557 | `public/images/Model thumbnails/custom desk dark walnut.jpg`<br>`public/images/Model thumbnails/customDeskDarkWalnut.jpg`                                                                                                                                                                          |
|          4,267 | `public/models/3d/scene.gltf`<br>`public/models/demo/scene.gltf`                                                                                                                                                                                                                                   |
|              0 | `public/images/favicon.ico`<br>`public/models/GLTFs/keyboards/60 keyboards/060 keyboard 1 - 4.3Dx12Wx1.4H.txt`<br>`public/models/GLTFs/keyboards/60 keyboards/060 keyboard 2 - 4.3Dx12.5Wx1.4H.txt`<br>`public/models/GLTFs/keyboards/full size keyboards/0full size keyboard - 5.5Dx18Wx1.5H.txt` |

## Files removed from the checkout

| File                                                                                                      |      Bytes |
| --------------------------------------------------------------------------------------------------------- | ---------: |
| `public/images/Model thumbnails/16 9 monitor 4 43_.jpg`                                                   |      9,923 |
| `public/images/Model thumbnails/16_9 monitor 3 no stand.jpg`                                              |      9,308 |
| `public/images/Model thumbnails/16x9 curved monitor 2 23.5in.jpg`                                         |     11,332 |
| `public/images/Model thumbnails/21 9 monitor 2 non curved no stand.jpg`                                   |      7,853 |
| `public/images/Model thumbnails/32_9 monitor no stand.jpg`                                                |      8,741 |
| `public/images/Model thumbnails/Ultrwide Monitor 1 no stand.jpg`                                          |      8,343 |
| `public/images/Model thumbnails/aukey lamp.jpg`                                                           |     10,520 |
| `public/images/Model thumbnails/curved large 16 9 monitor no stand.jpg`                                   |      6,995 |
| `public/images/Model thumbnails/custom desk alder.jpg`                                                    |     11,667 |
| `public/images/Model thumbnails/custom desk dark walnut.jpg`                                              |     10,557 |
| `public/images/Model thumbnails/custom desk italian oak.jpg`                                              |     12,078 |
| `public/images/Model thumbnails/custom desk zebrano.jpg`                                                  |     14,591 |
| `public/images/Model thumbnails/desktop 3.jpg`                                                            |     16,126 |
| `public/images/Model thumbnails/desktop 4 sliger mini black.jpg`                                          |     16,651 |
| `public/images/Model thumbnails/desktop 4 sliger mini white.jpg`                                          |     19,457 |
| `public/images/Model thumbnails/headphone stand.jpg`                                                      |     14,739 |
| `public/images/Model thumbnails/ipad 10.5in.jpg`                                                          |      7,379 |
| `public/images/Model thumbnails/logo desk.png`                                                            |     52,993 |
| `public/images/Model thumbnails/malm desk black.jpg`                                                      |     11,424 |
| `public/images/Model thumbnails/malm desk dark ash.jpg`                                                   |     14,931 |
| `public/images/Model thumbnails/malm desk white.jpg`                                                      |      8,010 |
| `public/images/Model thumbnails/microphone 2.jpg`                                                         |     12,286 |
| `public/images/Model thumbnails/monitor shelf 2.jpg`                                                      |      6,637 |
| `public/images/Model thumbnails/monitor shelf.jpg`                                                        |     10,426 |
| `public/images/Model thumbnails/mouse 3.jpg`                                                              |     13,787 |
| `public/images/Model thumbnails/other/60 Keyboard 2 8008.jpg`                                             |     13,520 |
| `public/images/Model thumbnails/other/full size keyboard white.jpg`                                       |     13,365 |
| `public/images/Model thumbnails/output platform.jpg`                                                      |     16,775 |
| `public/images/Model thumbnails/regular desk 1.jpg`                                                       |     13,213 |
| `public/images/Model thumbnails/rubiks cube.jpg`                                                          |     21,097 |
| `public/images/Model thumbnails/slim keyboard.jpg`                                                        |      9,421 |
| `public/images/Model thumbnails/speakers 3 primary.jpg`                                                   |     12,250 |
| `public/images/Model thumbnails/speakers 4 black.jpg`                                                     |     12,317 |
| `public/images/Model thumbnails/speakers 5 primary.jpg`                                                   |     13,433 |
| `public/images/Model thumbnails/standing desk 2 light wood top.jpg`                                       |     14,557 |
| `public/images/Model thumbnails/standing desk 2 white top.jpg`                                            |      9,726 |
| `public/images/Model thumbnails/tablet stand w tablet 10.5in.jpg`                                         |     12,520 |
| `public/images/Model thumbnails/tkl keyboard 8008.jpg`                                                    |     13,427 |
| `public/images/Model thumbnails/tkl keyboard allGrey.jpg`                                                 |     14,021 |
| `public/images/Model thumbnails/tkl keyboard allWhite.jpg`                                                |     14,370 |
| `public/images/Model thumbnails/tkl keyboard obw.jpg`                                                     |     15,105 |
| `public/images/Model thumbnails/tkl keyboard wgr.jpg`                                                     |     14,347 |
| `public/images/Model thumbnails/tkl keyboard ygb.jpg`                                                     |     14,679 |
| `public/images/Model thumbnails/tkl keyboard ypGrad.jpg`                                                  |     16,730 |
| `public/images/Model thumbnails/tv 1 43in.jpg`                                                            |      8,495 |
| `public/images/Model thumbnails/wall texture panel.jpg`                                                   |     11,710 |
| `public/images/Model thumbnails/xbox controller black.jpg`                                                |     13,175 |
| `public/images/Model thumbnails/xbox controller white and black.jpg`                                      |     12,334 |
| `public/images/Model thumbnails/xbox controller white.jpg`                                                |     10,833 |
| `public/images/Model thumbnails/xbox.jpg`                                                                 |     12,279 |
| `public/images/site/person_2.jpg`                                                                         |      3,724 |
| `public/images/site/person_3.jpg`                                                                         |      3,545 |
| `public/images/site/square-person_1.jpg`                                                                  |      2,600 |
| `public/images/site/square-person_2.jpg`                                                                  |      2,475 |
| `public/images/site/square-person_3.jpg`                                                                  |      2,430 |
| `public/models/GLTFs/YYadditional decorations/alarm clock.glb`                                            |     33,308 |
| `public/models/GLTFs/YYadditional decorations/headphone stand.glb`                                        |  1,871,920 |
| `public/models/GLTFs/YYadditional decorations/monitor shelf 2.glb`                                        |    844,496 |
| `public/models/GLTFs/YYadditional decorations/monitor shelf.glb`                                          |  9,883,648 |
| `public/models/GLTFs/YYadditional decorations/rubiks cube.glb`                                            |     26,100 |
| `public/models/GLTFs/YYadditional decorations/wall texture panel.glb`                                     |      8,932 |
| `public/models/GLTFs/YYadditional decorations/wall triangle lights.glb`                                   |     14,060 |
| `public/models/GLTFs/ZZZother/16x9 Monitor 1 textured.glb`                                                |  2,998,028 |
| `public/models/GLTFs/ZZZother/1x1 cube.glb`                                                               |      2,280 |
| `public/models/GLTFs/ZZZother/Reference Boxes/keyboard reference box.glb`                                 |      3,740 |
| `public/models/GLTFs/ZZZother/Reference Boxes/monitor reference box.glb`                                  |      3,688 |
| `public/models/GLTFs/ZZZother/Reference Boxes/mousepad reference box.glb`                                 |      3,788 |
| `public/models/GLTFs/ZZZother/Reference Boxes/standing desk references.glb`                               |     10,892 |
| `public/models/GLTFs/ZZZother/glow cube.glb`                                                              |      1,984 |
| `public/models/GLTFs/ZZZother/primitive sphere.glb`                                                       |    523,168 |
| `public/models/GLTFs/chairs/gaming chair black and white.glb`                                             |  8,601,816 |
| `public/models/GLTFs/computer towers/desktop 3.glb`                                                       |  9,892,424 |
| `public/models/GLTFs/computer towers/desktop 4 sliger mini black.glb`                                     |  5,878,856 |
| `public/models/GLTFs/computer towers/desktop 4 sliger mini white.glb`                                     |  5,878,816 |
| `public/models/GLTFs/consoles/xbox controller black.glb`                                                  |  1,069,060 |
| `public/models/GLTFs/consoles/xbox controller white and black.glb`                                        |  1,069,924 |
| `public/models/GLTFs/consoles/xbox controller white.glb`                                                  |  1,069,000 |
| `public/models/GLTFs/consoles/xbox.glb`                                                                   |    257,652 |
| `public/models/GLTFs/desks/alex desks/alex drawers - 22.9Dx14.1Wx27.5H.glb`                               |  2,080,584 |
| `public/models/GLTFs/desks/alex desks/alex drawers black.glb`                                             |  1,549,552 |
| `public/models/GLTFs/desks/alex desks/alex drawers white.glb`                                             |  1,549,544 |
| `public/models/GLTFs/desks/custom desks/custom desk alder.glb`                                            |  3,186,708 |
| `public/models/GLTFs/desks/custom desks/custom desk dark walnut.glb`                                      |  2,598,516 |
| `public/models/GLTFs/desks/custom desks/custom desk italian oak.glb`                                      |  1,273,536 |
| `public/models/GLTFs/desks/custom desks/custom desk zebrano.glb`                                          |  4,604,332 |
| `public/models/GLTFs/desks/desk supports/L shaped desk large small.glb`                                   |  1,264,128 |
| `public/models/GLTFs/desks/desk supports/L shaped desk large.glb`                                         |  1,263,864 |
| `public/models/GLTFs/desks/desk supports/linnmon desk leg.glb`                                            |     24,132 |
| `public/models/GLTFs/desks/desk supports/standing desk 1 leg.glb`                                         |    757,040 |
| `public/models/GLTFs/desks/malm desk/malm desk black.glb`                                                 |  1,165,548 |
| `public/models/GLTFs/desks/malm desk/malm desk dark ash.glb`                                              |    733,748 |
| `public/models/GLTFs/desks/malm desk/malm desk white.glb`                                                 |     53,968 |
| `public/models/GLTFs/desks/output platform/output platform.glb`                                           | 13,689,848 |
| `public/models/GLTFs/desks/regular desk/Zregular desk 1 reference plane.glb`                              |  1,141,108 |
| `public/models/GLTFs/desks/regular desk/regular desk 1 - 29.9Dx59.9Wx31.4H.glb`                           |  1,137,876 |
| `public/models/GLTFs/desks/standing desks/Zstanding desk 1 reference plane.glb`                           |  8,145,044 |
| `public/models/GLTFs/desks/standing desks/standing desk 2 light wood top.glb`                             |  6,456,924 |
| `public/models/GLTFs/desks/standing desks/standing desk 2 white top.glb`                                  |  3,951,924 |
| `public/models/GLTFs/favicon standing desk 1.glb`                                                         |  7,593,668 |
| `public/models/GLTFs/keyboards/60 keyboards/060 keyboard 1 - 4.3Dx12Wx1.4H.txt`                           |          0 |
| `public/models/GLTFs/keyboards/60 keyboards/060 keyboard 2 - 4.3Dx12.5Wx1.4H.txt`                         |          0 |
| `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 1 yw.glb`                                         | 12,303,548 |
| `public/models/GLTFs/keyboards/60 keyboards/60 Keyboard 2 pbr.glb`                                        | 11,320,068 |
| `public/models/GLTFs/keyboards/full size keyboards/0full size keyboard - 5.5Dx18Wx1.5H.txt`               |          0 |
| `public/models/GLTFs/keyboards/full size keyboards/full size keyboard pbr.glb`                            | 16,949,560 |
| `public/models/GLTFs/keyboards/work keyboards/slim keyboard.glb`                                          | 13,028,364 |
| `public/models/GLTFs/lamps/aukey lamp.glb`                                                                |  1,592,972 |
| `public/models/GLTFs/mice and mousepads/big mousepad - 12.5Dx36W.glb`                                     |    674,484 |
| `public/models/GLTFs/mice and mousepads/medium rgb mousepad - 12.5Dx14.9W.glb`                            |    666,100 |
| `public/models/GLTFs/mice and mousepads/mouse 3.glb`                                                      |  1,229,260 |
| `public/models/GLTFs/monitors/16 9 curved monitors 2 no stand/16x9 curved monitor 2 23.5in no stand.glb`  |  1,104,660 |
| `public/models/GLTFs/monitors/16 9 curved monitors 2 no stand/16x9 curved monitor 2 27in no stand.glb`    |  1,104,620 |
| `public/models/GLTFs/monitors/16 9 curved monitors 2 no stand/16x9 curved monitor 2 31.5in no stand.glb`  |  1,104,556 |
| `public/models/GLTFs/monitors/16 9 curved monitors 2/16x9 curved monitor 2 23.5in.glb`                    |  1,767,176 |
| `public/models/GLTFs/monitors/16 9 curved monitors 2/16x9 curved monitor 2 27in .glb`                     |  1,758,536 |
| `public/models/GLTFs/monitors/16 9 curved monitors 2/16x9 curved monitor 2 31.5in.glb`                    |  1,758,628 |
| `public/models/GLTFs/monitors/16 9 curved monitors no stand/curved 16 9 monitor  27in no stand.glb`       |  2,026,548 |
| `public/models/GLTFs/monitors/16 9 monitors 4/16 9 monitor 4 43_.glb`                                     |  1,104,804 |
| `public/models/GLTFs/monitors/21 9 curved monitors no stand/ultrawide curved monitor 2 30in no stand.glb` |  1,242,476 |
| `public/models/GLTFs/monitors/21 9 curved monitors no stand/ultrawide curved monitor 2 34in no stand.glb` |  1,242,412 |
| `public/models/GLTFs/monitors/21 9 curved monitors no stand/ultrawide curved monitor 2 38in no stand.glb` |  1,242,480 |
| `public/models/GLTFs/monitors/21 9 curved monitors/ultrawide curved monitor 2 30in.glb`                   |  2,191,280 |
| `public/models/GLTFs/monitors/21 9 curved monitors/ultrawide curved monitor 2 34in.glb`                   |  2,182,768 |
| `public/models/GLTFs/monitors/21 9 curved monitors/ultrawide curved monitor 2 38in.glb`                   |  2,190,576 |
| `public/models/GLTFs/monitors/tv 1/tv 1 43in.glb`                                                         |  3,786,376 |
| `public/models/GLTFs/monitors/tv 1/tv 1 49in.glb`                                                         |  3,786,384 |
| `public/models/GLTFs/monitors/tv 1/tv 1 55in.glb`                                                         |  1,619,868 |
| `public/models/GLTFs/monitors/tv 1/tv 1 65in.glb`                                                         |  1,620,024 |
| `public/models/GLTFs/monitors/tv 1/tv 1 75in.glb`                                                         |  1,619,896 |
| `public/models/GLTFs/monitors/tv 1/tv 1 85in.glb`                                                         |  1,619,896 |
| `public/models/GLTFs/music objects/microphone 1.glb`                                                      | 12,528,164 |
| `public/models/GLTFs/music objects/microphone 2.glb`                                                      |  4,933,056 |
| `public/models/GLTFs/pc components/graphics card.glb`                                                     |  3,715,352 |
| `public/models/GLTFs/pc components/motherboard.glb`                                                       |  2,061,520 |
| `public/models/GLTFs/rooms/Zroom 2 extra furniture.glb`                                                   |  3,977,020 |
| `public/models/GLTFs/rooms/Zroom 2 reference plane.glb`                                                   |    680,580 |
| `public/models/GLTFs/rooms/Zroom textured.glb`                                                            | 19,882,964 |
| `public/models/GLTFs/rooms/Zroom.glb`                                                                     |    657,268 |
| `public/models/GLTFs/rooms/room 2 no roof.glb`                                                            |  6,385,512 |
| `public/models/GLTFs/rooms/room 2.glb`                                                                    |  6,387,340 |
| `public/models/GLTFs/rooms/single sided wall.glb`                                                         |      1,288 |
| `public/models/GLTFs/speakers/speakers 3 primary.glb`                                                     |  1,207,064 |
| `public/models/GLTFs/speakers/speakers 3 secondary.glb`                                                   |    894,888 |
| `public/models/GLTFs/speakers/speakers 4 black.glb`                                                       |  1,208,760 |
| `public/models/GLTFs/speakers/speakers 4 red.glb`                                                         |  1,208,764 |
| `public/models/GLTFs/speakers/speakers 4 white.glb`                                                       |  1,208,756 |
| `public/models/GLTFs/speakers/speakers 5 primary.glb`                                                     |  1,467,496 |
| `public/models/GLTFs/speakers/speakers 5 secondary.glb`                                                   |  1,384,996 |
| `public/models/GLTFs/tablets/ipad 10.5in.glb`                                                             |    320,912 |
| `public/models/GLTFs/tablets/tablet stand w tablet 10.5in.glb`                                            |  1,842,616 |
| `public/models/GLTFs/tablets/tablet stand.glb`                                                            |  1,274,016 |
| `public/models/desks/alex desk 61 30.glb`                                                                 |  4,739,524 |
| `public/models/desks/alex desk 67 31.glb`                                                                 |  5,110,816 |
| `public/models/desks/alex desk 79 24.glb`                                                                 |  5,107,632 |
| `public/models/desks/linnmon desk 39 24.glb`                                                              |    121,404 |
| `public/models/desks/linnmon desk 47 24.glb`                                                              |    119,868 |
| `public/models/desks/linnmon desk 59 24.glb`                                                              |    119,932 |
| `public/models/desks/regular_desk_1_reference_plane.glb`                                                  |  1,141,108 |
| `public/models/desks/regular_desk_1_textured (1).glb`                                                     |  1,139,436 |
| `public/models/desks/standing_desk_1_reference_plane.glb`                                                 |  8,145,044 |
| `public/models/keyboards/60_Keyboard_1_textured.glb`                                                      |  3,030,376 |
| `public/models/keyboards/60_Keyboard_1test.glb`                                                           |  3,030,524 |
| `public/models/keyboards/full_size_keyboard_allgrey.glb`                                                  | 16,785,620 |
| `public/models/keyboards/myDeskSETUPasdfasdf.glb`                                                         | 11,207,328 |
| `public/models/lamps/defaultLamp.glb`                                                                     |    945,220 |
| `public/models/monitors/32x9_49Monitor.glb`                                                               | 15,990,320 |
| `public/models/mousepads/big_mousepad.glb`                                                                |    555,876 |
| `public/models/rooms/defaultRoom.glb`                                                                     |  3,274,060 |
| `public/models/rooms/room_2_no_roof.glb`                                                                  |  6,385,512 |
| `public/models/rooms/room_2_reference_plane.glb`                                                          |    680,580 |
| `public/models/ultrawideMonitor/defaultUltrawideMonitorNew.glb`                                           |  6,910,868 |
| `public/textures/lightParquet.jpg`                                                                        |  1,117,089 |
