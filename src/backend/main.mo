import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";

actor {
  type CellPosition = {
    col : Nat;
    row : Nat;
  };

  module CellPosition {
    public func compare(a : CellPosition, b : CellPosition) : Order.Order {
      switch (Nat.compare(a.col, b.col)) {
        case (#equal) { Nat.compare(a.row, b.row) };
        case (order) { order };
      };
    };
  };

  type Layer = {
    name : Text;
    layerType : Text;
    visible : Bool;
    opacity : Float;
    tintColor : Text;
    grayscale : Bool;
    blendMode : Text;
  };

  module Layer {
    public func compare(a : Layer, b : Layer) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type Texture = {
    id : Text;
    name : Text;
    width : Nat;
    height : Nat;
    layers : [Layer];
  };

  module Texture {
    public func compare(a : Texture, b : Texture) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type TextureSettings = {
    xOffset : Nat;
    yOffset : Nat;
    rotation : Nat;
    scale : Float;
    snapToGrid : Bool;
  };

  module TextureSettings {
    public func compare(a : TextureSettings, b : TextureSettings) : Order.Order {
      switch (Nat.compare(a.xOffset, b.xOffset)) {
        case (#equal) { Nat.compare(a.yOffset, b.yOffset) };
        case (order) { order };
      };
    };
  };

  type Cell = {
    position : CellPosition;
    texture : ?Texture;
    settings : TextureSettings;
  };

  module Cell {
    public func compare(a : Cell, b : Cell) : Order.Order {
      CellPosition.compare(a.position, b.position);
    };
  };

  type SkinOptions = {
    alpha : Float;
    color : Text;
    presetSwatches : [Text];
  };

  module SkinOptions {
    public func compare(a : SkinOptions, b : SkinOptions) : Order.Order {
      Float.compare(a.alpha, b.alpha);
    };
  };

  type Project = {
    name : Text;
    width : Nat;
    height : Nat;
    faceSize : Nat;
    created : Time.Time;
    lastModified : Time.Time;
    cells : [Cell];
    skinOptions : [SkinOptions];
  };

  module Project {
    public func compare(a : Project, b : Project) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let projects = Map.empty<Text, Project>();

  public shared ({ caller }) func createProject(name : Text, width : Nat, height : Nat, faceSize : Nat) : async Bool {
    let currentTime = Time.now();
    let cellList = List.empty<Cell>();

    for (i in Nat.range(0, width)) {
      let newCell : Cell = {
        position = { col = i; row = 0 };
        texture = null;
        settings = {
          xOffset = 0;
          yOffset = 0;
          rotation = 0;
          scale = 1.0;
          snapToGrid = true;
        };
      };
      cellList.add(newCell);
    };

    let newProject : Project = {
      name;
      width;
      height;
      faceSize;
      created = currentTime;
      lastModified = currentTime;
      cells = cellList.toArray();
      skinOptions = [];
    };
    projects.add(name, newProject);
    true;
  };

  public shared ({ caller }) func deleteProject(name : Text) : async Bool {
    if (not projects.containsKey(name)) { Runtime.trap("Project does not exist") };
    projects.remove(name);
    true;
  };

  public query ({ caller }) func listProjects() : async [Project] {
    projects.values().toArray().sort();
  };

  public shared ({ caller }) func updateCell(projectName : Text, cell : Cell) : async () {
    switch (projects.get(projectName)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?project) {
        let updatedCells = List.empty<Cell>();
        for (existingCell in project.cells.values()) {
          if (existingCell.position.col == cell.position.col and existingCell.position.row == cell.position.row) {
            updatedCells.add(cell);
          } else {
            updatedCells.add(existingCell);
          };
        };
        let updatedProject : Project = {
          name = project.name;
          width = project.width;
          height = project.height;
          faceSize = project.faceSize;
          created = project.created;
          lastModified = Time.now();
          cells = updatedCells.toArray();
          skinOptions = project.skinOptions;
        };
        projects.add(projectName, updatedProject);
      };
    };
  };

  public shared ({ caller }) func duplicateCell(projectName : Text, fromCol : Nat, fromRow : Nat, toCol : Nat, toRow : Nat) : async () {
    switch (projects.get(projectName)) {
      case (null) { Runtime.trap("Project does not exist") };
      case (?project) {
        var fromCell : ?Cell = null;
        let updatedCells = List.empty<Cell>();
        for (cell in project.cells.values()) {
          if (cell.position.col == fromCol and cell.position.row == fromRow) {
            fromCell := ?cell;
          };
          if (cell.position.col == toCol and cell.position.row == toRow) {
            switch (fromCell) {
              case (null) { Runtime.trap("Source cell not found") };
              case (?sourceCell) {
                let duplicatedCell : Cell = {
                  position = cell.position;
                  texture = sourceCell.texture;
                  settings = sourceCell.settings;
                };
                updatedCells.add(duplicatedCell);
              };
            };
          } else {
            updatedCells.add(cell);
          };
        };
        let updatedProject : Project = {
          name = project.name;
          width = project.width;
          height = project.height;
          faceSize = project.faceSize;
          created = project.created;
          lastModified = Time.now();
          cells = updatedCells.toArray();
          skinOptions = project.skinOptions;
        };
        projects.add(projectName, updatedProject);
      };
    };
  };

  public query ({ caller }) func getAtlasForExport(projectName : Text) : async ?Project {
    projects.get(projectName);
  };
};
