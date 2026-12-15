# MSFS Addon Dispatch

**[Try 0.9.9 · Pre-release](https://github.com/lavoied/msfs-addon-dispatch-Releases/releases/tag/v0.9.9)** · **[Video guide](https://lavoied.github.io/msfs-addon-dispatch-Releases/)** · [Wiki](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki) · [Report an issue](https://github.com/lavoied/msfs-addon-dispatch-Releases/issues)

MSFS Addon Dispatch is a Windows add-on manager for **Microsoft Flight Simulator 2024**. Browse your collection by cover, compare packages in a list or find airstrips along your route on an offline map. Save the add-ons you fly with and open their manuals from one place.

**New in [0.9.9 pre-release](https://github.com/lavoied/msfs-addon-dispatch-Releases/releases/tag/v0.9.9)** · [Transfer add-ons](#add-on-transfer) between Community and your library, edit your catalog in the redesigned Details panel, detect a library from MSFS Addons Linker 2024 and export diagnostic reports.

![Ten add-ons filtered by the Demo tag in Covers, with the Comanche 250 open for editing in Details](images/demo-details.jpg)

*The screenshots and setup instructions below show the 0.9.9 pre-release.*

## Browse the same collection three ways

- **Covers** makes it easy to recognize an aircraft by its livery or an airport by the surrounding terrain. Pick a cover to see its details alongside the collection.
- **List** lets you compare versions, sort by size and choose, resize or rearrange columns. Use **Ctrl-click** for individual rows or **Shift-click** for a range. Activate several add-ons together, or edit tags and subcategories in bulk within one main category.
- **Map** shows scenery with known coordinates offline. Explore individual airfields in a multi-airport pack or select an area along your route. Activation applies to the whole add-on, even when you select just one of its airports.

### Organize by the way you fly

Choose your own subcategories under Aircraft, Scenery and Other. You might split aircraft into *Floatplanes*, *Airliners* and *Gliders*, then use a shared *Bush flying* tag for both aircraft and airstrips.

Looking for a weekend destination? Choose **Scenery**, select **Canada** and add your *Bush flying* tag. Narrow the results by developer, favorites, star rating or active status. Remove any filter individually to widen your search.

### Pin a search or save a flight setup?

| If you want to… | Use | What happens next |
| --- | --- | --- |
| Find Canadian bush strips again | **Pin this view** | The sidebar shortcut reapplies your filters. New scenery that matches appears too. Opening the view leaves activation unchanged. |
| Fly with the same aircraft, airports and utilities | **Presets → +** | Dispatch saves the add-ons currently active, regardless of which rows you selected. Applying the preset activates its members and deactivates other managed add-ons. |

## Make each add-on easy to recognize

Select an aircraft and open **Details → Edit**. Give it a shorter display name, correct its category, choose a subcategory, add tags or record a source link and notes. The display name stays in your catalog and leaves the package manifest untouched.

**Want a different cover?** In Edit mode, look for **Thumbnails** in the upper-right corner of the picture. Paste a screenshot from your clipboard, find an image with Google Images or use the optional in-app search with your own Serper API key. Keep several images and choose one as the main cover.

**Thumbnail changes take effect immediately.** Canceling the rest of the edit won’t undo them.

<details>
<summary>See where to change the Comanche 250 cover</summary>

![Thumbnails panel with the current primary image and options to search for or paste another image](images/demo-thumbnails.jpg)

</details>

### Find the manual before departure

Open **Documents** in the sidebar for a fresh view independent of your current library filters. Dispatch groups PDF manuals by add-on, so you can open a checklist or guide in your default Windows PDF reader without hunting through package folders. The files stay where the publisher put them.

## Choose what loads in MSFS

**Library and Community.** Close MSFS before changing activation. Activating a library add-on creates a directory link in Community. Deactivating it removes only that link. The package stays in your library.

**Tools → Marketplace.** Already have a Marketplace airport and want to try another developer’s version? Close MSFS, look up the airport by ICAO code and choose **Backup Content.xml** before making changes. Disable the supported Marketplace airport, then activate your preferred scenery in the library. You can re-enable the Marketplace airport later. Changes to Content.xml take effect the next time MSFS starts.

**Tools → Diagnostics.** Check for duplicate packages, incomplete scenery, blocked links and overlapping airports. Two packages with the same airport code may complement each other. Review them before switching. Dispatch also warns about overlaps during activation and lets you switch supported packages, continue or cancel. Direct installations need manual review.

### Add-on transfer

**Available in the 0.9.9 pre-release.** Close MSFS and open **Tools → Add-on transfer**. Move a directly installed package from Community into a library subfolder. Dispatch checks free space, verifies the copied files with SHA-256 and replaces the original folder with a link so the add-on stays active.

You can also move a package back to Community as a direct installation. Dispatch keeps its catalog entry and thumbnails hidden. Check the publisher’s instructions first, especially if the add-on uses its own installer, licensing system or updater.

## Import and maintain your library

- Drop one or more **ZIP, RAR or 7z** archives onto Dispatch. Review the detected information and edit tags or subcategories while extraction runs. Each archive must contain a single MSFS package.
- Create a manual backup or enable weekly backups in **Settings**. Backups include the catalog, presets and pinned views. Back up your add-on files and Content.xml separately.
- Enable startup update checks to see an indicator beside **About** when a new version is available. You choose when to install it.

The interface is available in **English, French and Spanish**, with **Day and Night** modes.

## Getting started

1. Download **MSFSAddonDispatch.exe** from the [0.9.9 pre-release](https://github.com/lavoied/msfs-addon-dispatch-Releases/releases/tag/v0.9.9) or [stable 0.9.8 release](https://github.com/lavoied/msfs-addon-dispatch-Releases/releases/tag/v0.9.8). Save it in a writable folder and run it.
2. Select your **add-on library**. Dispatch scans subfolders, so you can keep your existing organization. In 0.9.9, you can also detect a library used by MSFS Addons Linker 2024.
3. Select your **MSFS 2024 Community folder**. The two folders must be separate, and neither can be inside the other. In 0.9.8 you can skip Community until you need activation.
4. Run **Scan** to build the catalog. Run it again after adding or changing add-on folders manually.
5. Browse, filter and activate the add-ons you need for your flight.

Setup and the first scan do not modify or move files in your library or Community folder. Existing links with matching folder names and destinations are recognized as active automatically.

To import a new archive, drag it anywhere onto the application window or click **Add new addon**. During import you can correct the category and add a new subcategory directly in the form. A category correction made during import does not override manifest detection on future scans.

## User guide

[Watch the video tutorials](https://lavoied.github.io/msfs-addon-dispatch-Releases/#videos) to see area selection, library filters and cover editing in action.

Visit the **[User Guide Wiki](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki)** for illustrated instructions.

- [Using the sidebar, pinned views and presets](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki/Sidebar-guide)
- [Adding and managing thumbnails](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki/Thumbnail-management)
- [Finding PDF manuals in Documents](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki/Documents)
- [Setting up optional image search with Serper](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki/Serper-setup)
- [Settings, backups and troubleshooting](https://github.com/lavoied/msfs-addon-dispatch-Releases/wiki/Settings-backups-and-troubleshooting)

## Requirements

- **Windows 10 or Windows 11, x64.**
- **Microsoft Flight Simulator 2024.** Dispatch is developed and tested exclusively with MSFS 2024.
- **Microsoft Edge WebView2 Runtime.** It is included with Windows 11 and already installed on the vast majority of Windows 10 devices. If Dispatch reports that it is missing, install the **Evergreen WebView2 Runtime** from [Microsoft's official download page](https://developer.microsoft.com/en-us/microsoft-edge/webview2/#download-section).

The portable release does **not** require a separate .NET installation or an installed copy of 7-Zip. Internet access is used for update checks and online image searches; the scenery map works offline.

## Simulator compatibility

Dispatch has been **tested exclusively with Microsoft Flight Simulator 2024**. MSFS 2020 is untested and unsupported.

## Why I built Dispatch

I have a background in software development and have built several applications for my organization. For a long time, I had been looking for an MSFS add-on manager that matched the way I wanted to organize and use my collection. Eventually, I decided to build my own.

Dispatch was developed entirely with the help of AI. I defined the features and workflows, guided the implementation, and tested and refined the application against my own library. AI handled the coding, while I focused on shaping a tool I wanted to use myself. Even with that assistance, this project has involved several weeks of hands-on work defining how things should behave, testing real add-ons, tracking down problems, and refining the interface through many iterations.

What began as a personal project has grown into something I hope other flight sim enthusiasts will find useful too.

## About this repository

This repository contains the application's **public releases**, user-facing documentation and the manifest used by the update checker. It does not contain the application source code.

See the [release notes](https://github.com/lavoied/msfs-addon-dispatch-Releases/releases) for the changes in each published version.
