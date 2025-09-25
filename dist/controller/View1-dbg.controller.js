var string = "";
var msg = "";
var owned = "";
var vorId = "";
sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageBox"

], function (Controller, JSONModel, MessageBox) {
	"use strict";

	return Controller.extend("clerk_new.zfleet_clerk_new.controller.View1", {
		onInit: function () {

			var DrpDown = {
				"Descision": [{
					"DescisionKey": "1",
					"DescisionText": "Yes"
				}, {
					"DescisionKey": "2",
					"DescisionText": "No"
				}]
			};
			var oModeldrop = new JSONModel(DrpDown);
			this.getView().setModel(oModeldrop, "drpDown");

			var DrpDown1 = {
				"Descision": [{
					"DescisionKey": "1",
					"DescisionText": "Repaired"
				}, {
					"DescisionKey": "2",
					"DescisionText": "Not Repaired"
				}]
			};
			var oModeldrop1 = new JSONModel(DrpDown1);
			this.getView().setModel(oModeldrop1, "drpDown1");
			var complete_url = window.location.href;
			var pieces = complete_url.split("ccc");
			if (pieces.length === 2) {
				string = pieces[1];
				this.zrecord = string.substr(1, 10);
				vorId = this.zrecord;
			}

			var that = this;
			var oModel = that.getOwnerComponent().getModel();
			var sPath = "/notificationSubmitSet('" + this.zrecord + "')";

			oModel.read(sPath, {
				success: function (oData, response) {
					var oModel3 = new sap.ui.model.json.JSONModel(oData);
					var osf = that.getView().byId("mainForm1");
					osf.setModel(oModel3);
					if (oData.eqtyp === "O") {
						owned = "X";
					}
					if (oData.clrkonsite_team === "Yes") {
						that.getView().byId("Rescue1").setSelectedKey(1);
						that.getView().byId("fixedtext1").setVisible(true);
						that.getView().byId("fixed1").setVisible(true);
						
					} else if (oData.clrkonsite_team === "No") {
						that.getView().byId("Rescue1").setSelectedKey(2);
					}

					if (oData.clrkonsite_team === "Yes" && oData.clrkteamvisit_date !== "00000000") {
						that.getView().byId("Date11").setVisible(true);
						that.getView().byId("DP11").setVisible(true);
						that.getView().byId("DP11").setValue(oData.clrkteamvisit_date);

					}

					if (oData.clrkonsite_team === "Yes" && oData.clrkteamvisit_time !== "") {
						that.getView().byId("Time11").setVisible(true);
						that.getView().byId("TP11").setVisible(true);
						that.getView().byId("TP11").setValue(oData.clrkteamvisit_time);

					}
					
					// fixed at location
					
					if (oData.clrkfixed_at_loc === "Yes") {
						that.getView().byId("fixed1").setSelectedKey(1);
						that.getView().byId("fixedtext1").setVisible(true);
						that.getView().byId("fixed1").setVisible(true);
					} else if (oData.clrkfixed_at_loc === "No") {
						that.getView().byId("fixed1").setSelectedKey(2);
						that.getView().byId("fixedtext1").setVisible(true);
						that.getView().byId("fixed1").setVisible(true);
					}
					
					//  Repair 
						if (oData.clrkrepair === "Yes") {
						that.getView().byId("Repair").setSelectedKey(1);
						that.getView().byId("Repairtext1").setVisible(true);
						that.getView().byId("Repair").setVisible(true);
					} else if (oData.clrkrepair === "No") {
						that.getView().byId("Repair").setSelectedKey(2);
						that.getView().byId("Repairtext1").setVisible(true);
						that.getView().byId("Repair").setVisible(true);
					}

					if (oData.clrkrepair === "Yes" && oData.clrkrepair_date !== "00000000") {
						that.getView().byId("Date21").setVisible(true);
						that.getView().byId("DP21").setVisible(true);
						that.getView().byId("DP21").setValue(oData.clrkrepair_date);

					}

					if (oData.clrkrepair === "Yes" && oData.clrkrepair_time !== "") {
						that.getView().byId("Time21").setVisible(true);
						that.getView().byId("TP21").setVisible(true);
						that.getView().byId("TP21").setValue(oData.clrkrepair_time);

					}
					
					
						//  Tow  
						if (oData.clrktow_van === "Yes") {
						that.getView().byId("towvan").setSelectedKey(1);
						that.getView().byId("Towtext1").setVisible(true);
						that.getView().byId("towvan").setVisible(true);
					} else if (oData.clrktow_van === "No") {
						that.getView().byId("towvan").setSelectedKey(2);
						that.getView().byId("Towtext1").setVisible(true);
						that.getView().byId("towvan").setVisible(true);
					}

					if (oData.clrktow_van === "Yes" && oData.clrktowvisit_date !== "00000000") {
						that.getView().byId("Date31").setVisible(true);
						that.getView().byId("DP31").setVisible(true);
						that.getView().byId("DP31").setValue(oData.clrktowvisit_date);

					}

					if (oData.clrktow_van === "Yes" && oData.clrktowvisit_time !== "") {
						that.getView().byId("Time31").setVisible(true);
						that.getView().byId("TP31").setVisible(true);
						that.getView().byId("TP31").setValue(oData.clrktowvisit_time);

					}

					if (oData.attachment1 === 'X')

					{
						that.getView().byId("onShowFront1").setVisible(true);
					}

					if (oData.attachment2 === 'X')

					{
						that.getView().byId("onShowFront2").setVisible(true);
					}

					if (oData.attachment3 === 'X')

					{
						that.getView().byId("onShowFront3").setVisible(true);
					}

					if (oData.attachment4 === 'X')

					{
						that.getView().byId("onShowFront4").setVisible(true);
					}

					if (oData.attachment5 === 'X')

					{
						that.getView().byId("onShowFront5").setVisible(true);
					}

					if (oData.attachment6 === 'X')

					{
						that.getView().byId("onShowFront6").setVisible(true);
					}

					if (oData.attachment7 === 'X')

					{
						that.getView().byId("onShowFront7").setVisible(true);
					}
					if (oData.attachment8 === 'X')

					{
						that.getView().byId("onShowFront8").setVisible(true);
					}
					if (oData.attachment9 === 'X')

					{
						that.getView().byId("onShowFront9").setVisible(true);
					}
					if (oData.attachment10 === 'X')

					{
						that.getView().byId("onShowFront10").setVisible(true);
					}

				},
				error: function (oData, response) {

				}
			});

		},

		showComment: function () {
			var that = this;
			var filter = [];
			var oModel = this.getOwnerComponent().getModel();
			var myFilter = new sap.ui.model.Filter("vor_id", sap.ui.model.FilterOperator.EQ, (vorId));
			filter.push(myFilter);
			var sPath1 = "/CommentSet";
			oModel.read(sPath1, {
				filters: filter,

				success: function (oData3, response1) {
					var oTableJSON = new sap.ui.model.json.JSONModel();
					var Data = {
						Table: oData3.results,
					};
					oTableJSON.setData(Data);
					that.getView().byId("IdClearanceType1").setVisible(true);
					that.getView().byId("id1").setModel(oTableJSON, "Data");
				},

				error: function () {
					// that.getView().getModel("localModel").setProperty("/SumitRequestVisible", false);
					// sap.m.MessageToast.show("No Data retreived");
				}
			});

		},
		onSaveRequest: function () {
			var that = this;
			var oModel = this.getOwnerComponent().getModel();
			var fixed_at_loc = this.getView().byId("fixed1")._getSelectedItemText();

			var onsite_team = this.getView().byId("Rescue1")._getSelectedItemText();
			var teamvisit_date = this.getView().byId("DP11").getValue();
			var teamvisit_time = this.getView().byId("TP11").getValue();

			var tow_van = this.getView().byId("towvan")._getSelectedItemText();
			var towvisit_date = this.getView().byId("DP31").getValue();
			var towvisit_time = this.getView().byId("TP31").getValue();

			var repair = this.getView().byId("Repair")._getSelectedItemText();
			var repair_date = this.getView().byId("DP21").getValue();
			var repair_time = this.getView().byId("TP21").getValue();
			var comment = this.getView().byId("idComment").getValue();

			var clrkrepaired = this.getView().byId("id2")._getSelectedItemText();
			
				
			var jack = this.getView().byId("Jack")._getSelectedItemText();
			var jackhandle = this.getView().byId("JackHandle")._getSelectedItemText();
			var sparetire = this.getView().byId("SpareTire")._getSelectedItemText();
			var triangle = this.getView().byId("Triangle")._getSelectedItemText();
			var wheelspanner = this.getView().byId("WheelSpanner")._getSelectedItemText();
			var fireextngr = this.getView().byId("FireExtinguisher")._getSelectedItemText();
			var airpipe = this.getView().byId("AirPipe")._getSelectedItemText();
			var radio = this.getView().byId("Radio")._getSelectedItemText();
			var fuelcap = this.getView().byId("FuelCap")._getSelectedItemText();
			var airscoop = this.getView().byId("AirScoop")._getSelectedItemText();
			var windscreenscratch = this.getView().byId("WindScreenScratch")._getSelectedItemText();
			var fronttype = this.getView().byId("FrontTyre")._getSelectedItemText();
			var backtyre = this.getView().byId("BackTyre")._getSelectedItemText();
			var lightcondition = this.getView().byId("LightCondition")._getSelectedItemText();
			var bodyscratch = this.getView().byId("BodyScratch")._getSelectedItemText();
			var mirrorrearview = this.getView().byId("MirrorRearView")._getSelectedItemText();
			var indecation = this.getView().byId("Indecation")._getSelectedItemText();
			var taillight = this.getView().byId("TailLight")._getSelectedItemText();
			var sidelight = this.getView().byId("SideLight")._getSelectedItemText();
			var numberplate = this.getView().byId("NumberPlate")._getSelectedItemText();
			var protectionbars = this.getView().byId("ProtectionBars")._getSelectedItemText();
			var istimarah = this.getView().byId("Istimarah")._getSelectedItemText();
			var fahssticker = this.getView().byId("FahsSticker")._getSelectedItemText();
			var motcards = this.getView().byId("MotCards")._getSelectedItemText();
			var brandingquality = this.getView().byId("BrandingQuality")._getSelectedItemText();
			
			
			
			var Entry = {
					jack: jack,
				jackhandle: jackhandle,
				sparetire: sparetire,
				triangle: triangle,
				wheelspanner: wheelspanner,
				fireextngr: fireextngr,
				airpipe: airpipe,
				radio: radio,
				fuelcap: fuelcap,
				airscoop: airscoop,
				windscreenscratch: windscreenscratch,
				fronttype: fronttype,
				backtyre: backtyre,
				lightcondition: lightcondition,
				bodyscratch: bodyscratch,
				mirrorrearview: mirrorrearview,
				indecation: indecation,
				taillight: taillight,
				sidelight: sidelight,
				numberplate: numberplate,
				protectionbars: protectionbars,
				istimarah: istimarah,
				fahssticker: fahssticker,
				motcards: motcards,
				brandingquality: brandingquality,
				clrkrepaired: clrkrepaired,
				fixed_at_loc: fixed_at_loc,
				onsite_team: onsite_team,
				teamvisit_date: teamvisit_date,
				teamvisit_time: teamvisit_time,
				tow_van: tow_van,
				towvisit_date: towvisit_date,
				towvisit_time: towvisit_time,
				repair: repair,
				repair_date: repair_date,
				repair_time: repair_time,
				vor_id: vorId,
				Comment: comment

			};

			oModel.create("/ClerkSet",
				Entry, {
					success: function (data) {
						if (data.eMsg === "") {
							msg = "Request has been Saved";
						} else {
							msg = data.eMsg;
						}

						that.getView().byId("Idsubmit").setVisible(false);

sap.m.MessageToast.show(msg);
						// sap.m.MessageBox.alert(
						// 	msg, {
						// 		//			styleClass: bCompact ? "sapUiSizeCompact" : ""
						// 		onClose: function (oAction) {
						// 			//	window.print();
						// 			// window.location.reload();
						// 		}
						// 	}

						// );
					},
					error: function (data) {
						debugger;
						sap.m.MessageToast.show(msg);
						// sap.m.MessageBox.alert(
						// 	"Error in submitting Request !", {
						// 		//			styleClass: bCompact ? "sapUiSizeCompact" : ""
						// 		onClose: function (oAction) {
						// 			//	window.print();
						// 			// window.location.reload();
						// 		}
						// 	}

						// );
					}
				});
		},

		onRepaired: function () {
			var that = this;
			var oModel = this.getOwnerComponent().getModel();
			var fixed_at_loc = this.getView().byId("fixed1")._getSelectedItemText();

			var onsite_team = this.getView().byId("Rescue1")._getSelectedItemText();
			var teamvisit_date = this.getView().byId("DP11").getValue();
			var teamvisit_time = this.getView().byId("TP11").getValue();

			var tow_van = this.getView().byId("towvan")._getSelectedItemText();
			var towvisit_date = this.getView().byId("DP31").getValue();
			var towvisit_time = this.getView().byId("TP31").getValue();

			var repair = this.getView().byId("Repair")._getSelectedItemText();
			var repair_date = this.getView().byId("DP21").getValue();
			var repair_time = this.getView().byId("TP21").getValue();
			var comment = this.getView().byId("idComment").getValue();

			var Entry = {
				clrkrepaired: 'Y',
				fixed_at_loc: fixed_at_loc,
				onsite_team: onsite_team,
				teamvisit_date: teamvisit_date,
				teamvisit_time: teamvisit_time,
				tow_van: tow_van,
				towvisit_date: towvisit_date,
				towvisit_time: towvisit_time,
				repair: repair,
				repair_date: repair_date,
				repair_time: repair_time,
				vor_id: vorId,
				Comment: comment

			};

			oModel.create("/ClerkSet",
				Entry, {
					success: function (data) {
						if (data.eMsg === "") {
							msg = "Request has been Saved";
						} else {
							msg = data.eMsg;
						}

						that.getView().byId("Idsubmit").setVisible(false);

						sap.m.MessageBox.alert(
							msg, {
								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
								onClose: function (oAction) {
									//	window.print();
									// window.location.reload();
								}
							}

						);
					},
					error: function (data) {
						debugger;
						sap.m.MessageBox.alert(
							"Error in submitting Request !", {
								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
								onClose: function (oAction) {
									//	window.print();
									// window.location.reload();
								}
							}

						);
					}
				});
		},

		onNotRepaired: function () {
			var that = this;
			var oModel = this.getOwnerComponent().getModel();
			var fixed_at_loc = this.getView().byId("fixed1")._getSelectedItemText();

			var onsite_team = this.getView().byId("Rescue11")._getSelectedItemText();
			var teamvisit_date = this.getView().byId("DP1").getValue();
			var teamvisit_time = this.getView().byId("TP1").getValue();

			var tow_van = this.getView().byId("towvan")._getSelectedItemText();
			var towvisit_date = this.getView().byId("DP31").getValue();
			var towvisit_time = this.getView().byId("TP31").getValue();

			var repair = this.getView().byId("Repair")._getSelectedItemText();
			var repair_date = this.getView().byId("DP21").getValue();
			var repair_time = this.getView().byId("TP21").getValue();
			var comment = this.getView().byId("idComment").getValue();

			var Entry = {
				clrkrepaired: 'N',
				fixed_at_loc: fixed_at_loc,
				onsite_team: onsite_team,
				teamvisit_date: teamvisit_date,
				teamvisit_time: teamvisit_time,
				tow_van: tow_van,
				towvisit_date: towvisit_date,
				towvisit_time: towvisit_time,
				repair: repair,
				repair_date: repair_date,
				repair_time: repair_time,
				vor_id: vorId,
				Comment: comment

			};

			oModel.create("/ClerkSet",
				Entry, {
					success: function (data) {
						if (data.eMsg === "") {
							msg = "Request has been Saved";
						} else {
							msg = data.eMsg;
						}

						that.getView().byId("Idsubmit").setVisible(false);

						sap.m.MessageBox.alert(
							msg, {
								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
								onClose: function (oAction) {
									//	window.print();
									// window.location.reload();
								}
							}

						);
					},
					error: function (data) {
						debugger;
						sap.m.MessageBox.alert(
							"Error in submitting Request !", {
								//			styleClass: bCompact ? "sapUiSizeCompact" : ""
								onClose: function (oAction) {
									//	window.print();
									// window.location.reload();
								}
							}

						);
					}
				});
		},
		onShow: function (oEvent) {

			debugger;
			var a = oEvent.getParameters();
			var c = a.id;
			var b = c.split('--');
			var id = b[2];
			var ApprovalLvl1 = "";
			if (id === "onShowFront1") {
				ApprovalLvl1 = 'AT1';
			}

			if (id === "onShowFront2") {
				ApprovalLvl1 = 'AT2';
			}

			if (id === "onShowFront3") {
				ApprovalLvl1 = 'AT3';
			}

			if (id === "onShowFront4") {
				ApprovalLvl1 = 'AT1';
			}

			if (id === "onShowFront5") {
				ApprovalLvl1 = 'AT5';
			}

			if (id === "onShowFront6") {
				ApprovalLvl1 = 'AT6';
			}

			if (id === "onShowFront7") {
				ApprovalLvl1 = 'AT7';
			}
			if (id === "onShowFront8") {
				ApprovalLvl1 = 'AT8';
			}
			if (id === "onShowFront9") {
				ApprovalLvl1 = 'AT9';
			}

			if (id === "onShowFront10") {
				ApprovalLvl1 = 'AT10';
			}

			if (ApprovalLvl1 !== "") {
				//call SAP and get file data
				var that = this;
				var oModel = that.getOwnerComponent().getModel();
				var sPath = "/attachmentsSet(zvor_id=" + "'" + this.zrecord + "'" + ",Ztype=" + "'" + ApprovalLvl1 + "'" + ")"; // sap.ui.model.FilterOperator.EQ, Ztempid )";

				oModel.read(sPath, {
					success: function (oData, response) {
						//var oModel3 = new sap.ui.model.json.JSONModel(oData);
						var fMres = oData.Content;
						var fType = oData.Filetype;
						var fName = oData.Filename;

						fMres = "data:" + fType + ";base64," + fMres;

						if (!that.displayContent) {
							that.displayContent = sap.ui.xmlfragment("clerk_new.zfleet_clerk_new.fragment.filepreview", that);
							that.getView().addDependent(that.displayContent);
						}

						var splitTest = fType.split("/");
						var mimType = splitTest[0];
						var fType = fName.split(".");
						var fileType = fType[1];

						switch (mimType) {
						case 'image':
							sap.ui.getCore().byId("idPdfViewer").setVisible(false);
							sap.ui.getCore().byId("image").setVisible(true);
							sap.ui.getCore().byId("image").setSrc(fMres);
							break;
						default:
							sap.ui.getCore().byId("idPdfViewer").setVisible(true);
							sap.ui.getCore().byId("image").setVisible(false);
							var html = sap.ui.getCore().byId("idPdfViewer");
							html.setContent('<iframe src="' + fMres +
								'" embedded="true" frameborder="0" target="_top" width="2000px" height="2000px"></iframe>');
							break;
						}
						debugger;
						if (fileType !== "docx" && fileType !== "pub" && fileType !== "xls" && fileType !== "ppt" && fileType !== "doc" && fileType !==
							"xlsx") {
							that.displayContent.open();
							that.fragOpen = true;
						}
						if (that.fragOpen === undefined) {
							window.open(fMres, "_self");
							fMres = fMres.replace("data:APPLICATION/WWI;base64,", "");
						}

						//	this.displayContent.open();

					},
					error: function () {

						sap.m.MessageToast.show("No Data retreived");
					}

				});
			}

		},

		onPressBarCloseBtn: function (oEvent) {
			this.displayContent.close();
			this.fragOpen = undefined;
		},

		onSaveFront1: function () {
			var oFileUploader = this.getView().byId("idfront1");
			var domRef = oFileUploader.getFocusDomRef();
			var file = domRef.files[0];
			if (domRef.files.length !== 0) {
				var that = this;
				this.filenameLicense = file.name;
				this.filetypeLicense = file.type;
				this.getView().byId("idfront1").setValueState(sap.ui.core.ValueState.None);
				var reader = new FileReader();

				reader.onload = function (e) {
					debugger;
					//	var vContent = e.currentTarget.result.replace("application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,",
					//		"");
					var vContent = e.currentTarget.result.replace("data:" + that.filetypeLicense + ";base64,", "");
					//that.postToSap(that.getView().byId("idTemp").getText(), that.filename, that.filetype, vContent, "SHOPLICENSE");
					var oDataModel = that.getView().getModel();
					var payLoad = {
						"zvor_id": that.getView().byId("idVor").getText(),
						"Ztype": "FRONT1",
						//"Content": btoa(vContent),
						"Content": vContent,
						"Filename": that.filenameLicense,
						"Filetype": that.filetypeLicense

					};
					oDataModel.create("/attachmentsSet", payLoad, {
						success: function (oEvent) {
							sap.m.MessageToast.show("Success");
						},
						error: function (oError) {
							sap.m.MessageToast.show("error");
						}
					});
				};
				//file reader will start reading
				reader.readAsDataURL(file);
			}
		},
	onChangefixed: function (oEvent) {
			var a = this.getView().byId("fixed1")._getSelectedItemText();
			if (a === "Yes") {

				if (owned === "X") {

					this.getView().byId("Repairtext1").setVisible(true);
					this.getView().byId("Repair").setVisible(true);
				} else {
					MessageBox.confirm("Please submit request to Fleet clerk for furthur apporval.");
				}
				// this.getView().byId("Rescuetext").setVisible(true);
				// this.getView().byId("Rescue").setVisible(true);
				this.getView().byId("Towtext").setVisible(false);
				this.getView().byId("towvan").setVisible(false);

			} else if (a === "No") {
				// this.getView().byId("Rescuetext").setVisible(false);
				// this.getView().byId("Rescue").setVisible(false);
				if (owned === "X") {
					this.getView().byId("Towtext").setVisible(true);
					this.getView().byId("towvan").setVisible(true);

					this.getView().byId("Repairtext1").setVisible(false);
					this.getView().byId("Repair").setVisible(false);
					this.getView().byId("Date21").setVisible(false);
					this.getView().byId("DP21").setVisible(false);
					this.getView().byId("Time21").setVisible(false);
					this.getView().byId("TP21").setVisible(false);
				}

			}

		},
		
		onChangefixed2: function (oEvent) {
			var a = this.getView().byId("Rescue1")._getSelectedItemText();
			if (a === "Yes") {

				// this.getView().byId("Repairtext").setVisible(true);
				// this.getView().byId("Repair").setVisible(true);
				this.getView().byId("fixedtext1").setVisible(true);
				this.getView().byId("fixed1").setVisible(true);

				// MessageBox.confirm("Please submit request to Fleet clerk for furthur apporval.");

				this.getView().byId("Date11").setVisible(true);
				this.getView().byId("DP11").setVisible(true);
				this.getView().byId("Time11").setVisible(true);
				this.getView().byId("TP11").setVisible(true);
				this.getView().byId("Towtext1").setVisible(false);
				this.getView().byId("towvan").setVisible(false);
				// 	this.getView().byId("Date3").setVisible(false);
				// this.getView().byId("DP3").setVisible(false);
				// this.getView().byId("Time3").setVisible(false);
				// this.getView().byId("TP3").setVisible(false);
			} else if (a === "No") {
				this.getView().byId("Date11").setVisible(false);
				this.getView().byId("DP11").setVisible(false);
				this.getView().byId("Time11").setVisible(false);
				this.getView().byId("TP11").setVisible(false);
				this.getView().byId("Towtext1").setVisible(true);
				this.getView().byId("towvan").setVisible(true);

			}
		},
		

		onChangefixed3: function (oEvent) {
			var a = this.getView().byId("towvan")._getSelectedItemText();
			if (a === "Yes" && owned === "X") {
				this.getView().byId("Date31").setVisible(true);
				this.getView().byId("DP31").setVisible(true);
				this.getView().byId("Time31").setVisible(true);
				this.getView().byId("TP31").setVisible(true);
				// this.getView().byId("Truck").setVisible(true);
				this.getView().byId("Date4").setVisible(true);
				this.getView().byId("DP4").setVisible(true);
				this.getView().byId("Time4").setVisible(true);
				this.getView().byId("TP4").setVisible(true);

				this.getView().byId("Date5").setVisible(true);
				this.getView().byId("DP5").setVisible(true);
				this.getView().byId("Time5").setVisible(true);
				this.getView().byId("TP5").setVisible(true);

				this.getView().byId("Date6").setVisible(true);
				this.getView().byId("DP6").setVisible(true);
				this.getView().byId("Time6").setVisible(true);
				this.getView().byId("TP6").setVisible(true);
				// this.getView().byId("TruckNum").setVisible(true);
			} else if (a === "No" && owned === "X") {
				this.getView().byId("Date31").setVisible(false);
				this.getView().byId("DP31").setVisible(false);
				this.getView().byId("Time31").setVisible(false);
				this.getView().byId("TP31").setVisible(false);
				// this.getView().byId("Truck").setVisible(false);
				// this.getView().byId("TruckNum").setVisible(false);
				this.getView().byId("Date4").setVisible(false);
				this.getView().byId("DP4").setVisible(false);
				this.getView().byId("Time4").setVisible(false);
				this.getView().byId("TP4").setVisible(false);

				this.getView().byId("Date5").setVisible(false);
				this.getView().byId("DP5").setVisible(false);
				this.getView().byId("Time5").setVisible(false);
				this.getView().byId("TP5").setVisible(false);

				this.getView().byId("Date6").setVisible(false);
				this.getView().byId("DP6").setVisible(false);
				this.getView().byId("Time6").setVisible(false);
				this.getView().byId("TP6").setVisible(false);
			}
		},


	onChangefixed4: function (oEvent) {
			var a = this.getView().byId("Repair")._getSelectedItemText();
			if (a === "Yes" && owned === "X") {
				this.getView().byId("Date21").setVisible(true);
				this.getView().byId("DP21").setVisible(true);
				this.getView().byId("Time21").setVisible(true);
				this.getView().byId("TP21").setVisible(true);
				
				this.getView().byId("Reporttext1").setVisible(true);
				this.getView().byId("Report1").setVisible(true);
				// this.getView().byId("Date4").setVisible(true);
				// this.getView().byId("DP4").setVisible(true);
				// this.getView().byId("Time4").setVisible(true);
				// this.getView().byId("TP4").setVisible(true);

				// this.getView().byId("Date5").setVisible(true);
				// this.getView().byId("DP5").setVisible(true);
				// this.getView().byId("Time5").setVisible(true);
				// this.getView().byId("TP5").setVisible(true);

				// this.getView().byId("Date6").setVisible(true);
				// this.getView().byId("DP6").setVisible(true);
				// this.getView().byId("Time6").setVisible(true);
				// this.getView().byId("TP6").setVisible(true);

				this.getView().byId("Towtext1").setVisible(false);
				this.getView().byId("towvan").setVisible(false);
				this.getView().byId("Date31").setVisible(false);
				this.getView().byId("DP31").setVisible(false);
				this.getView().byId("Time31").setVisible(false);
				this.getView().byId("TP31").setVisible(false);
			
				// this.getView().byId("Truck").setVisible(false);
				// this.getView().byId("TruckNum").setVisible(false);
			} else if (a === "No" && owned === "X") {
				this.getView().byId("Date21").setVisible(false);
				this.getView().byId("DP21").setVisible(false);
				this.getView().byId("Time21").setVisible(false);
				this.getView().byId("TP21").setVisible(false);
				this.getView().byId("Towtext1").setVisible(true);
				this.getView().byId("towvan").setVisible(true);
				
					this.getView().byId("Reporttext1").setVisible(false);
				this.getView().byId("Report1").setVisible(false);
				//  this.getView().byId("Date3").setVisible(true);
				//  this.getView().byId("DP3").setVisible(true);
				//  this.getView().byId("Time3").setVisible(true);
				//  this.getView().byId("TP3").setVisible(true);
				//  	this.getView().byId("Truck").setVisible(true);
				// this.getView().byId("TruckNum").setVisible(true);
				// this.getView().byId("Date4").setVisible(false);
				// this.getView().byId("DP4").setVisible(false);
				// this.getView().byId("Time4").setVisible(false);
				// this.getView().byId("TP4").setVisible(false);

				// this.getView().byId("Date5").setVisible(false);
				// this.getView().byId("DP5").setVisible(false);
				// this.getView().byId("Time5").setVisible(false);
				// this.getView().byId("TP5").setVisible(false);

				// this.getView().byId("Date6").setVisible(false);
				// this.getView().byId("DP6").setVisible(false);
				// this.getView().byId("Time6").setVisible(false);
				// this.getView().byId("TP6").setVisible(false);
			}
		},
		
		
		onChangefixed1: function () {
			this.getView().byId("DP11").setVisible(true);
			this.getView().byId("TP11").setVisible(true);
		}
	});
});